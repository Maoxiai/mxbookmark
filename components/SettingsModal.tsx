import {
  Eye,
  EyeOff,
  ExternalLink,
  Save,
  Check,
  Globe,
  Sparkles,
  Cpu,
  Sun,
  Moon,
  Monitor,
  ArrowLeft,
  ShieldCheck,
  Database,
  Upload,
  Download,
  Trash2,
  Loader2,
  AlertCircle,
  CheckCircle2,
  List,
  Palette,
} from 'lucide-react';
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { toast } from 'sonner';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { PROVIDER_MODELS, PROVIDER_OPTIONS, type ProviderConfig } from '@/lib/aiConstants';
import { isLanguage, localize, localizeTemplate, useI18n } from '@/lib/i18n';
import { useTheme, type Theme } from '@/lib/theme';
import { testApiConnectionViaBackground } from '@/services/aiClient';
import { hasWebScanPermission, revokeWebScanPermission } from '@/services/permissions';
import { clearAllLocalData, getSettings, saveSettings } from '@/services/storage';
import type { AIProvider, AppSettings, Language } from '@/types';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSettingsSaved?: () => void;
}

const INTERFACE_LANGUAGE_OPTIONS = [
  { value: 'en', label: 'English', flag: '🇺🇸' },
  { value: 'zh', label: '简体中文', flag: '🇨🇳' },
  { value: 'ja', label: '日本語', flag: '🇯🇵' },
  { value: 'ko', label: '한국어', flag: '🇰🇷' },
  { value: 'es', label: 'Español', flag: '🇪🇸' },
  { value: 'fr', label: 'Français', flag: '🇫🇷' },
  { value: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { value: 'ru', label: 'Русский', flag: '🇷🇺' },
  { value: 'tr', label: 'Türkçe', flag: '🇹🇷' },
] as const;

const CUSTOM_MODEL_SENTINEL = '__custom__';

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  onSettingsSaved,
}) => {
  const { lang, setLang, t } = useI18n();
  const { theme, setTheme } = useTheme();
  const importInputRef = useRef<HTMLInputElement | null>(null);

  const [initialSnapshot, setInitialSnapshot] = useState<string>('');
  const [provider, setProvider] = useState<AIProvider>('google');
  const [geminiKey, setGeminiKey] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');
  const [anthropicKey, setAnthropicKey] = useState('');
  const [xaiKey, setXaiKey] = useState('');
  const [groqKey, setGroqKey] = useState('');
  const [deepseekKey, setDeepseekKey] = useState('');
  const [modelName, setModelName] = useState('gemini-3.8-flash');
  const [isManualModel, setIsManualModel] = useState(false);
  const [showKey, setShowKey] = useState(false);

  const [aiLanguage, setAiLanguage] = useState<'auto' | Language>('auto');
  const [trashRetentionDays, setTrashRetentionDays] = useState<number>(30);
  const [isSaved, setIsSaved] = useState(false);

  // API key test state
  const [testState, setTestState] = useState<{
    status: 'idle' | 'testing' | 'ok' | 'error';
    message?: string;
  }>({ status: 'idle' });

  // Clear local data confirmation & optional site scan permission state
  const [confirmClearData, setConfirmClearData] = useState(false);
  const [hasScanPermission, setHasScanPermission] = useState(false);

  useEffect(() => {
    if (isOpen) {
      hasWebScanPermission().then(setHasScanPermission);
      getSettings().then((s) => {
        const activeProvider = s.aiProvider || 'google';
        const defaultForProvider =
          PROVIDER_OPTIONS.find((p) => p.value === activeProvider)?.defaultModel ||
          'gemini-3.8-flash';
        const resolvedModel = s.modelName || defaultForProvider;
        const resolvedAiLang = s.aiLanguage || 'auto';
        const resolvedRetention = s.trashRetentionDays || 30;

        setProvider(activeProvider);
        setGeminiKey(s.geminiApiKey || '');
        setOpenaiKey(s.openaiApiKey || '');
        setAnthropicKey(s.anthropicApiKey || '');
        setXaiKey(s.xaiApiKey || '');
        setGroqKey(s.groqApiKey || '');
        setDeepseekKey(s.deepseekApiKey || '');
        setModelName(resolvedModel);
        setAiLanguage(resolvedAiLang);
        setTrashRetentionDays(resolvedRetention);

        const knownModels = PROVIDER_MODELS[activeProvider] || [];
        setIsManualModel(Boolean(resolvedModel && !knownModels.includes(resolvedModel)));

        setInitialSnapshot(
          JSON.stringify({
            aiProvider: activeProvider,
            geminiApiKey: s.geminiApiKey || '',
            openaiApiKey: s.openaiApiKey || '',
            anthropicApiKey: s.anthropicApiKey || '',
            xaiApiKey: s.xaiApiKey || '',
            groqApiKey: s.groqApiKey || '',
            deepseekApiKey: s.deepseekApiKey || '',
            modelName: resolvedModel,
            aiLanguage: resolvedAiLang,
            trashRetentionDays: resolvedRetention,
          })
        );
      });
      setIsSaved(false);
      setTestState({ status: 'idle' });
      setConfirmClearData(false);
    }
  }, [isOpen]);

  const currentSnapshot = useMemo(
    () =>
      JSON.stringify({
        aiProvider: provider,
        geminiApiKey: geminiKey.trim(),
        openaiApiKey: openaiKey.trim(),
        anthropicApiKey: anthropicKey.trim(),
        xaiApiKey: xaiKey.trim(),
        groqApiKey: groqKey.trim(),
        deepseekApiKey: deepseekKey.trim(),
        modelName: modelName.trim(),
        aiLanguage,
        trashRetentionDays,
      }),
    [
      provider,
      geminiKey,
      openaiKey,
      anthropicKey,
      xaiKey,
      groqKey,
      deepseekKey,
      modelName,
      aiLanguage,
      trashRetentionDays,
    ]
  );

  const hasChanges = Boolean(initialSnapshot) && currentSnapshot !== initialSnapshot;

  const currentProviderConfig: ProviderConfig = useMemo(() => {
    return PROVIDER_OPTIONS.find((p) => p.value === provider) ?? PROVIDER_OPTIONS[0]!;
  }, [provider]);

  const rawModelList = useMemo(() => {
    return PROVIDER_MODELS[provider] || [];
  }, [provider]);

  const modelSelectItems = useMemo(() => {
    return [
      ...rawModelList.map((id) => ({ value: id, label: id })),
      {
        value: CUSTOM_MODEL_SENTINEL,
        label: localize(
          lang,
          () => 'Custom model…',
          () => 'Özel model gir…',
          () => '自定义模型…'
        ),
      },
    ];
  }, [rawModelList, lang]);

  const aiLanguageOptions = useMemo(
    () => [
      {
        value: 'auto',
        label: localize(
          lang,
          () => 'Auto (same as request)',
          () => 'Otomatik (istek diliyle aynı)',
          () => '自动（与请求语言相同）'
        ),
      },
      ...INTERFACE_LANGUAGE_OPTIONS.map(({ value, label }) => ({ value, label })),
    ],
    [lang]
  );

  const retentionOptions = useMemo(
    () => [
      {
        value: '7',
        label: localize(
          lang,
          () => '7 days',
          () => '7 gün',
          () => '7 天'
        ),
      },
      {
        value: '14',
        label: localize(
          lang,
          () => '14 days',
          () => '14 gün',
          () => '14 天'
        ),
      },
      {
        value: '30',
        label: localize(
          lang,
          () => '30 days',
          () => '30 gün',
          () => '30 天'
        ),
      },
      {
        value: '90',
        label: localize(
          lang,
          () => '90 days',
          () => '90 gün',
          () => '90 天'
        ),
      },
    ],
    [lang]
  );

  if (!isOpen) return null;

  const handleProviderChange = (p: AIProvider) => {
    setProvider(p);
    setTestState({ status: 'idle' });
    const cfg = PROVIDER_OPTIONS.find((opt) => opt.value === p);
    const modelsForNewProvider = PROVIDER_MODELS[p] || [];
    if (!modelsForNewProvider.includes(modelName)) {
      setModelName(cfg?.defaultModel || modelsForNewProvider[0] || '');
      setIsManualModel(false);
    }
  };

  const getActiveKey = () => {
    switch (provider) {
      case 'google':
        return geminiKey;
      case 'openai':
        return openaiKey;
      case 'anthropic':
        return anthropicKey;
      case 'xai':
        return xaiKey;
      case 'groq':
        return groqKey;
      case 'deepseek':
        return deepseekKey;
      default:
        return '';
    }
  };

  const setActiveKey = (val: string) => {
    setTestState({ status: 'idle' });
    switch (provider) {
      case 'google':
        setGeminiKey(val);
        break;
      case 'openai':
        setOpenaiKey(val);
        break;
      case 'anthropic':
        setAnthropicKey(val);
        break;
      case 'xai':
        setXaiKey(val);
        break;
      case 'groq':
        setGroqKey(val);
        break;
      case 'deepseek':
        setDeepseekKey(val);
        break;
    }
  };

  const handleTestKey = async () => {
    const key = getActiveKey().trim();
    if (!key) {
      setTestState({
        status: 'error',
        message: localize(
          lang,
          () => 'Enter an API key first.',
          () => 'Lütfen önce bir API anahtarı girin.',
          () => '请先输入 API 密钥。'
        ),
      });
      return;
    }

    setTestState({ status: 'testing' });
    try {
      await testApiConnectionViaBackground({
        provider,
        apiKey: key,
        modelName: modelName.trim() || currentProviderConfig.defaultModel,
      });
      setTestState({
        status: 'ok',
        message: localizeTemplate(
          lang,
          'tpl_45',
          [currentProviderConfig.label],
          () => `Connected to ${currentProviderConfig.label}`,
          () => `${currentProviderConfig.label} bağlantısı doğrulandı`,
          () => `已连接 ${currentProviderConfig.label}`
        ),
      });
    } catch (err: any) {
      setTestState({
        status: 'error',
        message:
          err?.message ||
          localize(
            lang,
            () => 'Connection failed.',
            () => 'Bağlantı testi başarısız.',
            () => '连接失败。'
          ),
      });
    }
  };

  const handleSave = async () => {
    const nextSettings: AppSettings = {
      aiProvider: provider,
      geminiApiKey: geminiKey.trim(),
      openaiApiKey: openaiKey.trim(),
      anthropicApiKey: anthropicKey.trim(),
      xaiApiKey: xaiKey.trim(),
      groqApiKey: groqKey.trim(),
      deepseekApiKey: deepseekKey.trim(),
      modelName: modelName.trim() || currentProviderConfig.defaultModel,
      language: lang,
      aiLanguage,
      trashRetentionDays,
    };

    await saveSettings(nextSettings);
    setInitialSnapshot(currentSnapshot);
    setIsSaved(true);
    toast.success(
      t('savedToast') ||
        localize(
          lang,
          () => 'Saved!',
          () => 'Ayarlar kaydedildi!',
          () => '已保存！'
        )
    );
    onSettingsSaved?.();
    setTimeout(() => {
      setIsSaved(false);
    }, 1500);
  };

  const handleExportSettings = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      settings: {
        aiProvider: provider,
        modelName: modelName.trim(),
        language: lang,
        aiLanguage,
        trashRetentionDays,
        theme,
      },
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mxbookmark-settings-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(
      localize(
        lang,
        () => 'Settings exported',
        () => 'Ayarlar dışa aktarıldı',
        () => '设置已导出'
      )
    );
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const s = parsed?.settings || parsed;
      if (s.aiProvider && PROVIDER_MODELS[s.aiProvider as AIProvider]) {
        setProvider(s.aiProvider);
      }
      if (typeof s.modelName === 'string' && s.modelName.trim()) {
        setModelName(s.modelName.trim());
      }
      if (isLanguage(s.language)) {
        await setLang(s.language);
      }
      if (s.aiLanguage === 'auto' || isLanguage(s.aiLanguage)) {
        setAiLanguage(s.aiLanguage);
      }
      if (typeof s.trashRetentionDays === 'number' && s.trashRetentionDays > 0) {
        setTrashRetentionDays(s.trashRetentionDays);
      }
      if (s.theme === 'light' || s.theme === 'dark' || s.theme === 'system') {
        await setTheme(s.theme);
      }
      toast.success(
        localize(
          lang,
          () => 'Settings imported — click Save to apply',
          () => 'Ayarlar içe aktarıldı — kaydetmeyi unutmayın',
          () => '设置已导入——点击保存以应用'
        )
      );
    } catch {
      toast.error(
        localize(
          lang,
          () => 'Invalid settings JSON file',
          () => 'Geçersiz ayar dosyası',
          () => '无效的设置 JSON 文件'
        )
      );
    }
  };

  const handleClearLocalData = async () => {
    await clearAllLocalData();
    try {
      localStorage.clear();
    } catch {}
    setGeminiKey('');
    setOpenaiKey('');
    setAnthropicKey('');
    setXaiKey('');
    setGroqKey('');
    setDeepseekKey('');
    setProvider('google');
    setModelName('gemini-3.8-flash');
    setIsManualModel(false);
    setAiLanguage('auto');
    setTrashRetentionDays(30);
    await setTheme('system');
    setConfirmClearData(false);
    setTestState({ status: 'idle' });
    setInitialSnapshot(
      JSON.stringify({
        aiProvider: 'google',
        geminiApiKey: '',
        openaiApiKey: '',
        anthropicApiKey: '',
        xaiApiKey: '',
        groqApiKey: '',
        deepseekApiKey: '',
        modelName: 'gemini-3.8-flash',
        aiLanguage: 'auto',
        trashRetentionDays: 30,
      })
    );
    onSettingsSaved?.();
    toast.success(
      localize(
        lang,
        () => 'All local data cleared',
        () => 'Tüm yerel veriler silindi',
        () => '所有本地数据已清除'
      )
    );
  };

  return (
    <div className="animate-in fade-in slide-in-from-top-1 mx-auto flex w-full max-w-4xl flex-1 flex-col space-y-3 p-3 duration-150 ease-[var(--ease-out)]">
      {/* Top Bar with Back Button (same pattern as Recycle Bin) */}
      <div className="border-border/40 flex items-center justify-between gap-2 border-b pb-3">
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={onClose}
            title={t('backBtn') || 'Back'}
            aria-label={t('backBtn') || 'Back'}
            className="border-border/60 h-7 cursor-pointer gap-1 px-2 text-xs font-medium active:scale-[0.97]"
          >
            <ArrowLeft className="size-3.5" />
            <span>{t('backBtn') || 'Back'}</span>
          </Button>
          <div>
            <h2 className="text-foreground text-sm font-semibold tracking-tight">
              {t('settingsTitle') || 'Settings'}
            </h2>
          </div>
        </div>
        <Badge variant="outline" className="text-muted-foreground h-4.5 text-[9.5px] font-normal">
          {t('byokBadge')}
        </Badge>
      </div>

      {/* ===================== GROUP 1: AI ===================== */}
      <section className="border-border/60 bg-card space-y-3 rounded-xl border p-3 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <Sparkles className="size-3.5 text-amber-500" />
          <h3 className="text-foreground text-xs font-semibold tracking-tight">AI</h3>
        </div>

        {/* Provider */}
        <div className="space-y-1">
          <label className="text-muted-foreground flex items-center gap-1 text-[10.5px] font-medium">
            <Cpu className="text-muted-foreground/80 h-3 w-3" />
            <span>{t('providerLabel')}</span>
          </label>
          <Select
            items={PROVIDER_OPTIONS.map((p) => ({
              value: p.value,
              label: p.label,
            }))}
            value={provider}
            onValueChange={(val) => handleProviderChange(val as AIProvider)}
          >
            <SelectTrigger className="bg-muted/20 border-border/70 hover:bg-muted/30 h-8 w-full cursor-pointer text-xs focus-visible:ring-1">
              <SelectValue placeholder={t('selectProviderPlaceholder')} />
            </SelectTrigger>
            <SelectContent>
              {PROVIDER_OPTIONS.map((p) => (
                <SelectItem key={p.value} value={p.value}>
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-xs font-medium">{p.label}</span>
                    <span className="text-muted-foreground text-[10px]">{p.badge}</span>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* API Key + Test Button */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <label className="text-muted-foreground text-[10.5px] font-medium">
              {currentProviderConfig.label} {t('apiKeyLabel') || 'API Key'}
            </label>
            <a
              href={currentProviderConfig.keyUrl}
              target="_blank"
              rel="noreferrer"
              className="text-primary flex items-center gap-0.5 text-[10px] hover:underline"
            >
              {currentProviderConfig.isFree
                ? t('getKeyLink') || 'Get Free Key'
                : localize(
                    lang,
                    () => 'Get API Key',
                    () => 'API Anahtarı Al',
                    () => '获取 API 密钥'
                  )}{' '}
              <ExternalLink className="h-2.5 w-2.5" />
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="relative flex-1">
              <Input
                type={showKey ? 'text' : 'password'}
                value={getActiveKey()}
                onChange={(e) => setActiveKey(e.target.value)}
                placeholder={currentProviderConfig.keyPrefix}
                className="h-8 pr-8 font-mono text-[11px]"
              />
              <button
                type="button"
                onClick={() => setShowKey(!showKey)}
                aria-label={showKey ? 'Hide API key' : 'Show API key'}
                className="text-muted-foreground hover:text-foreground absolute top-1/2 right-2 -translate-y-1/2 cursor-pointer transition-transform active:scale-95"
              >
                {showKey ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              </button>
            </div>

            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleTestKey}
              disabled={testState.status === 'testing' || !getActiveKey().trim()}
              className="border-border/70 h-8 shrink-0 cursor-pointer gap-1 px-2.5 text-[11px] font-medium active:scale-[0.97]"
            >
              {testState.status === 'testing' ? (
                <Loader2 className="size-3 animate-spin" />
              ) : testState.status === 'ok' ? (
                <CheckCircle2 className="size-3 text-emerald-500" />
              ) : null}
              <span>
                {localize(
                  lang,
                  () => 'Test',
                  () => 'Test Et',
                  () => '测试'
                )}
              </span>
            </Button>
          </div>

          {testState.status === 'ok' && (
            <div className="flex items-center gap-1.5 text-[10.5px] font-medium text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-3 shrink-0" />
              <span>{testState.message}</span>
            </div>
          )}
          {testState.status === 'error' && (
            <div className="text-destructive flex items-start gap-1.5 text-[10.5px]">
              <AlertCircle className="mt-0.5 size-3 shrink-0" />
              <span className="break-words">{testState.message}</span>
            </div>
          )}
        </div>

        {/* Model Selection (Custom model option inside dropdown) */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <label className="text-muted-foreground text-[10.5px] font-medium">
              {t('modelLabel')}
            </label>
            {isManualModel && (
              <button
                type="button"
                onClick={() => {
                  setIsManualModel(false);
                  if (!rawModelList.includes(modelName)) {
                    setModelName(currentProviderConfig.defaultModel || rawModelList[0] || '');
                  }
                }}
                className="text-primary flex cursor-pointer items-center gap-1 text-[10px] hover:underline"
              >
                <List className="h-2.5 w-2.5" />
                <span>
                  {localize(
                    lang,
                    () => 'Back to list',
                    () => 'Listeden seç',
                    () => '返回列表'
                  )}
                </span>
              </button>
            )}
          </div>

          {isManualModel ? (
            <Input
              type="text"
              value={modelName}
              onChange={(e) => setModelName(e.target.value)}
              placeholder={currentProviderConfig.defaultModel}
              className="h-8 font-mono text-[11px]"
            />
          ) : (
            <Select
              items={modelSelectItems}
              value={modelName}
              onValueChange={(val) => {
                if (val === CUSTOM_MODEL_SENTINEL) {
                  setIsManualModel(true);
                } else if (val) {
                  setModelName(val);
                }
              }}
            >
              <SelectTrigger className="bg-muted/20 border-border/70 hover:bg-muted/30 h-8 w-full cursor-pointer font-mono text-xs focus-visible:ring-1">
                <SelectValue placeholder={t('selectModelPlaceholder')} />
              </SelectTrigger>
              <SelectContent className="max-h-60">
                {rawModelList.map((id) => (
                  <SelectItem key={id} value={id}>
                    <span className="font-mono text-[11px] font-medium">{id}</span>
                  </SelectItem>
                ))}
                <SelectItem value={CUSTOM_MODEL_SENTINEL}>
                  <span className="text-primary text-[11px] font-medium">
                    ✏️{' '}
                    {localize(
                      lang,
                      () => 'Custom model…',
                      () => 'Özel model gir…',
                      () => '自定义模型…'
                    )}
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>
          )}
        </div>

        {/* AI Response Language */}
        <div className="space-y-1">
          <label className="text-muted-foreground text-[10.5px] font-medium">
            {localize(
              lang,
              () => 'AI response language',
              () => 'AI yanıt dili',
              () => 'AI 回复语言'
            )}
          </label>
          <Select
            items={aiLanguageOptions}
            value={aiLanguage}
            onValueChange={(val) => {
              if (val === 'auto' || isLanguage(val)) {
                setAiLanguage(val);
              }
            }}
          >
            <SelectTrigger className="bg-muted/20 border-border/70 hover:bg-muted/30 h-8 w-full cursor-pointer text-xs focus-visible:ring-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {aiLanguageOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className="text-xs font-medium">{opt.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Accurate, Web Store-compliant Privacy & Data Notice */}
        <div className="bg-muted/20 border-border/50 text-muted-foreground flex items-start gap-2 rounded-lg border p-2.5 text-[10px] leading-relaxed">
          <ShieldCheck className="mt-0.5 size-3.5 shrink-0 text-emerald-500" />
          <div className="space-y-0.5">
            <p>
              {localizeTemplate(
                lang,
                'tpl_46',
                [currentProviderConfig.label],
                () =>
                  `Stored only on this device. Sent only to ${currentProviderConfig.label} when you use AI features.`,
                () =>
                  `API anahtarınız yalnızca bu cihazda saklanır ve AI özelliklerini kullandığınızda sadece ${currentProviderConfig.label} API'sine gönderilir.`,
                () => `仅保存在此设备上。使用 AI 功能时只发送给 ${currentProviderConfig.label}。`
              )}
            </p>
            <p className="text-muted-foreground/80">
              {localize(
                lang,
                () =>
                  'Only bookmark titles, URLs, and folder names are shared — page content is never stored.',
                () =>
                  'AI isteklerinde yalnızca yer imi başlığı, URL ve klasör adları paylaşılır — sayfa içeriği saklanmaz.',
                () => '仅共享书签标题、URL 和文件夹名称——页面内容绝不会被存储。'
              )}
            </p>
          </div>
        </div>
      </section>

      {/* ===================== GROUP 2: APPEARANCE ===================== */}
      <section className="border-border/60 bg-card space-y-3 rounded-xl border p-3 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <Palette className="size-3.5 text-sky-500" />
          <h3 className="text-foreground text-xs font-semibold tracking-tight">
            {localize(
              lang,
              () => 'Appearance',
              () => 'Görünüm',
              () => '外观'
            )}
          </h3>
        </div>

        {/* Interface Language */}
        <div className="space-y-1">
          <label className="text-muted-foreground flex items-center gap-1 text-[10.5px] font-medium">
            <Globe className="text-muted-foreground/80 h-3 w-3" />
            <span>
              {localize(
                lang,
                () => 'Interface language',
                () => 'Arayüz dili',
                () => '界面语言'
              )}
            </span>
          </label>
          <Select
            items={INTERFACE_LANGUAGE_OPTIONS}
            value={lang}
            onValueChange={(val) => {
              if (isLanguage(val)) {
                setLang(val);
              }
            }}
          >
            <SelectTrigger className="bg-muted/20 border-border/70 hover:bg-muted/30 h-8 w-full cursor-pointer text-xs focus-visible:ring-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {INTERFACE_LANGUAGE_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className="mr-1.5">{opt.flag}</span>
                  <span className="text-xs font-medium">{opt.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Theme: System / Light / Dark */}
        <div className="space-y-1">
          <label className="text-muted-foreground text-[10.5px] font-medium">
            {localize(
              lang,
              () => 'Theme',
              () => 'Tema',
              () => '主题'
            )}
          </label>
          <div className="bg-muted/30 border-border/60 grid grid-cols-3 gap-1 rounded-lg border p-1">
            {(
              [
                {
                  value: 'system' as Theme,
                  label: localize(
                    lang,
                    () => 'System',
                    () => 'Sistem',
                    () => '跟随系统'
                  ),
                  icon: Monitor,
                },
                {
                  value: 'light' as Theme,
                  label: localize(
                    lang,
                    () => 'Light',
                    () => 'Açık',
                    () => '浅色'
                  ),
                  icon: Sun,
                },
                {
                  value: 'dark' as Theme,
                  label: localize(
                    lang,
                    () => 'Dark',
                    () => 'Koyu',
                    () => '深色'
                  ),
                  icon: Moon,
                },
              ] as const
            ).map((opt) => {
              const Icon = opt.icon;
              const isSelected = theme === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setTheme(opt.value)}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-md py-1.5 text-[11px] font-medium transition-[background-color,color,border-color,box-shadow] duration-150 ease-[var(--ease-out)] active:scale-[0.98] ${
                    isSelected
                      ? 'bg-card text-foreground border-border/70 border font-semibold shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon className="size-3" />
                  <span>{opt.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ===================== GROUP 3: DATA ===================== */}
      <section className="border-border/60 bg-card space-y-3 rounded-xl border p-3 shadow-2xs">
        <div className="flex items-center gap-1.5">
          <Database className="size-3.5 text-emerald-500" />
          <h3 className="text-foreground text-xs font-semibold tracking-tight">
            {localize(
              lang,
              () => 'Data',
              () => 'Veri',
              () => '数据'
            )}
          </h3>
        </div>

        {/* Trash Retention */}
        <div className="space-y-1">
          <label className="text-muted-foreground text-[10.5px] font-medium">
            {localize(
              lang,
              () => 'Trash retention period',
              () => 'Çöp kutusu saklama süresi',
              () => '回收站保留时间'
            )}
          </label>
          <Select
            items={retentionOptions}
            value={String(trashRetentionDays)}
            onValueChange={(val) => {
              const num = Number(val);
              if (num > 0) setTrashRetentionDays(num);
            }}
          >
            <SelectTrigger className="bg-muted/20 border-border/70 hover:bg-muted/30 h-8 w-full cursor-pointer text-xs focus-visible:ring-1">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {retentionOptions.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  <span className="text-xs font-medium">{opt.label}</span>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Optional Web Link-Checking Permission */}
        <div className="border-border/40 bg-muted/20 flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2">
          <div className="min-w-0 space-y-0.5">
            <p className="text-foreground text-[10.5px] font-medium">
              {localize(
                lang,
                () => 'Site access permission (404 / HTTPS)',
                () => 'Site tarama izni (404 / HTTPS)',
                () => '站点访问权限（404 / HTTPS）'
              )}
            </p>
            <p className="text-muted-foreground text-[9.5px]">
              {hasScanPermission
                ? localize(
                    lang,
                    () => 'Granted — used only when you run a link check',
                    () => 'Verildi — yalnızca siz tarama başlattığınızda kullanılır',
                    () => '已授权——仅在你运行链接检查时使用'
                  )
                : localize(
                    lang,
                    () => 'Not granted yet (requested on demand in Doctor)',
                    () => 'Henüz verilmedi (Doctor taramasında istenir)',
                    () => '尚未授权（在书签医生中按需请求）'
                  )}
            </p>
          </div>
          {hasScanPermission && (
            <Button
              type="button"
              size="xs"
              variant="outline"
              onClick={async () => {
                const removed = await revokeWebScanPermission();
                if (removed) {
                  setHasScanPermission(false);
                  toast.success(
                    localize(
                      lang,
                      () => 'Site access permission revoked',
                      () => 'Site tarama izni kaldırıldı',
                      () => '站点访问权限已撤销'
                    )
                  );
                }
              }}
              className="h-6 shrink-0 cursor-pointer px-2 text-[10px]"
            >
              {localize(
                lang,
                () => 'Revoke',
                () => 'İzni kaldır',
                () => '撤销授权'
              )}
            </Button>
          )}
        </div>

        {/* Import / Export Settings */}
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            size="xs"
            variant="outline"
            onClick={handleExportSettings}
            className="h-7 cursor-pointer gap-1 px-2.5 text-[11px]"
          >
            <Download className="size-3" />
            <span>
              {localize(
                lang,
                () => 'Export settings',
                () => 'Ayarları dışa aktar',
                () => '导出设置'
              )}
            </span>
          </Button>

          <Button
            type="button"
            size="xs"
            variant="outline"
            onClick={() => importInputRef.current?.click()}
            className="h-7 cursor-pointer gap-1 px-2.5 text-[11px]"
          >
            <Upload className="size-3" />
            <span>
              {localize(
                lang,
                () => 'Import settings',
                () => 'Ayarları içe aktar',
                () => '导入设置'
              )}
            </span>
          </Button>
          <input
            ref={importInputRef}
            type="file"
            accept=".json,application/json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {/* Clear All Local Data */}
        <div className="border-border/40 border-t pt-2">
          {confirmClearData ? (
            <div className="flex items-center justify-between gap-2 rounded-lg border border-rose-500/30 bg-rose-500/10 px-2.5 py-2">
              <span className="text-[10.5px] font-medium text-rose-700 dark:text-rose-300">
                {localize(
                  lang,
                  () => 'Erase API keys, trash, and snapshots?',
                  () => 'API anahtarları, çöp kutusu ve yedekler silinsin mi?',
                  () => '要清除 API 密钥、回收站和备份吗？'
                )}
              </span>
              <div className="flex shrink-0 items-center gap-1.5">
                <Button
                  type="button"
                  size="xs"
                  variant="destructive"
                  onClick={handleClearLocalData}
                  className="h-6 cursor-pointer px-2 text-[10px]"
                >
                  {localize(
                    lang,
                    () => 'Confirm',
                    () => 'Evet, sil',
                    () => '确认'
                  )}
                </Button>
                <Button
                  type="button"
                  size="xs"
                  variant="ghost"
                  onClick={() => setConfirmClearData(false)}
                  className="h-6 cursor-pointer px-2 text-[10px]"
                >
                  {t('cancelBtn')}
                </Button>
              </div>
            </div>
          ) : (
            <Button
              type="button"
              size="xs"
              variant="ghost"
              onClick={() => setConfirmClearData(true)}
              className="text-destructive hover:bg-destructive/10 hover:text-destructive h-7 cursor-pointer gap-1 px-2 text-[11px]"
            >
              <Trash2 className="size-3" />
              <span>
                {localize(
                  lang,
                  () => 'Clear all local data',
                  () => 'Tüm yerel verileri sil',
                  () => '清除所有本地数据'
                )}
              </span>
            </Button>
          )}
        </div>
      </section>

      {/* Footer Save / Cancel */}
      <div className="flex items-center justify-end gap-2 pt-1 pb-2">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onClose}
          className="h-7.5 cursor-pointer px-3 text-xs active:scale-95"
        >
          {t('cancelBtn')}
        </Button>
        <Button
          type="button"
          size="sm"
          disabled={!hasChanges}
          onClick={handleSave}
          className="bg-primary h-7.5 cursor-pointer gap-1.5 px-3.5 text-xs font-medium shadow-xs active:scale-97 disabled:cursor-not-allowed disabled:opacity-45"
        >
          {isSaved ? <Check className="h-3.5 w-3.5" /> : <Save className="h-3.5 w-3.5" />}
          {isSaved ? t('savedToast') : t('saveBtn')}
        </Button>
      </div>
    </div>
  );
};
