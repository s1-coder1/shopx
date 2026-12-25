import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  AlertTriangle,
  ArrowRight,
  Bell,
  Boxes,
  ChartNoAxesColumn,
  CheckCircle2,
  ChevronDown,
  Edit3,
  Eye,
  EyeOff,
  Filter,
  Globe2,
  ImagePlus,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  Moon,
  Package,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Sun,
  Trash2,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import './style.css';
import './responsive.css';

const API = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const languages = ['uz', 'en', 'ru'];
const labels = {
  uz: {
    loginTitle: 'Hisobingizga kirish',
    registerTitle: 'Yangi hisob yarating',
    login: 'Kirish',
    register: "Ro‘yxatdan o‘tish",
    name: 'Ismingiz',
    email: 'Email manzili',
    password: 'Parol',
    showPassword: 'Parolni ko‘rsatish',
    hidePassword: 'Parolni yashirish',
    delete: 'O‘chirish',
    wait: 'Kuting...',
    genericError: 'Xatolik yuz berdi',
    noAccount: 'Hisobingiz yo‘qmi?',
    hasAccount: 'Hisobingiz bormi?',
    shopNote: 'ShopX · Mahsulotlar boshqaruvi',
    home: 'Bosh sahifa',
    mainMenu: 'ASOSIY MENYU',
    dashboard: 'Dashboard',
    products: 'Mahsulotlar',
    stats: 'Statistika',
    users: 'Foydalanuvchilar',
    help: 'YORDAM',
    settings: 'Sozlamalar',
    logout: 'Chiqish',
    allProducts: 'Barcha mahsulotlar',
    productCatalog: 'Mahsulotlar katalogi',
    manageInventory: 'Ombordagi barcha mahsulotlarni boshqaring.',
    browseProducts: 'Mavjud mahsulotlarni ko‘rib chiqing.',
    searchProducts: 'Mahsulot nomini qidiring...',
    clear: 'Tozalash',
    addProduct: 'Mahsulot qo‘shish',
    newProduct: 'Yangi mahsulot qo‘shish',
    editProduct: 'Mahsulotni tahrirlash',
    productDetails: 'Mahsulot ma’lumotlarini kiriting.',
    uploadImage: 'Rasm yuklash',
    imageLimit: 'JPG, PNG yoki WEBP · Maks. 5 MB',
    productName: 'Mahsulot nomi',
    productPlaceholder: 'Masalan: Noutbuk Lenovo',
    price: 'Narxi',
    quantity: 'Soni',
    description: 'Tavsif (ixtiyoriy)',
    descriptionPlaceholder: 'Mahsulot haqida qisqacha...',
    cancel: 'Bekor qilish',
    save: 'Saqlash',
    createProduct: 'Mahsulotni qo‘shish',
    productAdded: 'Mahsulot qo‘shildi',
    productUpdated: 'Mahsulot yangilandi',
    productDeleted: 'Mahsulot o‘chirildi',
    confirmDelete: 'mahsuloti o‘chirilsinmi?',
    noProducts: 'Mahsulotlar topilmadi',
    emptyProducts: 'Hozircha bu yerda mahsulot yo‘q.',
    loading: 'Yuklanmoqda...',
    itemCount: 'ta mahsulot',
    totalProducts: 'Jami mahsulotlar',
    totalQuantity: 'Jami mahsulot soni',
    warehouseValue: 'Ombor qiymati',
    lowStock: 'Kam qolgan mahsulot',
    totalUsers: 'Foydalanuvchilar',
    outOfStock: 'Tugagan mahsulotlar',
    stockTotal: 'Jami mahsulotlar:',
    stockQuantity: 'Jami miqdor:',
    stockValue: 'Umumiy qiymat:',
    inventoryDashboard: 'Do‘koningiz faoliyatini bir joydan kuzating.',
    recentProducts: 'So‘nggi mahsulotlar',
    seeAll: 'Barchasini ko‘rish',
    usersDescription: 'Ro‘yxatdan o‘tgan foydalanuvchilar soni.',
    userList: 'Foydalanuvchilar ro‘yxati',
    usersEmpty: 'Hisoblar muvaffaqiyatli ro‘yxatdan o‘tganda shu yerda ko‘rinadi.',
    available: 'Mavjud',
    low: 'Kam qoldi',
    unavailable: 'Mavjud emas',
    unit: 'dona',
    itemPrice: 'Narxi (so‘m)',
    itemQuantity: 'Soni (dona)',
    totalItemValue: 'Umumiy qiymat',
    theme: 'Ko‘rinish',
    themeDescription: 'Ilova ko‘rinishini tanlang.',
    light: 'Yorug‘',
    dark: 'Qorong‘i',
    language: 'Til',
    languageDescription: 'Ilova tilini tanlang.',
    savedAutomatically: 'Tanlovlar avtomatik saqlanadi.',
    settingsDescription: 'Til va ko‘rinish sozlamalarini boshqaring.',
    adminRole: 'Administrator',
    userRole: 'Foydalanuvchi',
    settingsSaved: 'Sozlama saqlandi',
    emailHint: 'Gmail, iCloud va boshqa email manzillaridan foydalaning.',
  },
  en: {
    loginTitle: 'Sign in to your account',
    registerTitle: 'Create a new account',
    login: 'Sign in',
    register: 'Create account',
    name: 'Your name',
    email: 'Email address',
    password: 'Password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    delete: 'Delete',
    wait: 'Please wait...',
    genericError: 'Something went wrong',
    noAccount: 'Don’t have an account?',
    hasAccount: 'Already have an account?',
    shopNote: 'ShopX · Product management',
    home: 'Home',
    mainMenu: 'MAIN MENU',
    dashboard: 'Dashboard',
    products: 'Products',
    stats: 'Statistics',
    users: 'Users',
    help: 'HELP',
    settings: 'Settings',
    logout: 'Sign out',
    allProducts: 'All products',
    productCatalog: 'Product catalog',
    manageInventory: 'Manage all products in your inventory.',
    browseProducts: 'Browse the products currently available.',
    searchProducts: 'Search products...',
    clear: 'Clear',
    addProduct: 'Add product',
    newProduct: 'Add a new product',
    editProduct: 'Edit product',
    productDetails: 'Enter the product details.',
    uploadImage: 'Upload image',
    imageLimit: 'JPG, PNG or WEBP · Max 5 MB',
    productName: 'Product name',
    productPlaceholder: 'For example: Lenovo laptop',
    price: 'Price',
    quantity: 'Quantity',
    description: 'Description (optional)',
    descriptionPlaceholder: 'Brief product description...',
    cancel: 'Cancel',
    save: 'Save',
    createProduct: 'Add product',
    productAdded: 'Product added',
    productUpdated: 'Product updated',
    productDeleted: 'Product deleted',
    confirmDelete: 'delete this product?',
    noProducts: 'No products found',
    emptyProducts: 'There are no products here yet.',
    loading: 'Loading...',
    itemCount: 'products',
    totalProducts: 'Total products',
    totalQuantity: 'Total item quantity',
    warehouseValue: 'Inventory value',
    lowStock: 'Low-stock products',
    totalUsers: 'Users',
    outOfStock: 'Out of stock',
    stockTotal: 'Total products:',
    stockQuantity: 'Total quantity:',
    stockValue: 'Total value:',
    inventoryDashboard: 'Monitor your store activity in one place.',
    recentProducts: 'Recent products',
    seeAll: 'View all',
    usersDescription: 'Number of registered users.',
    userList: 'User list',
    usersEmpty: 'Registered accounts will appear here.',
    available: 'In stock',
    low: 'Low stock',
    unavailable: 'Out of stock',
    unit: 'items',
    itemPrice: 'Price (UZS)',
    itemQuantity: 'Quantity',
    totalItemValue: 'Total value',
    theme: 'Appearance',
    themeDescription: 'Choose how the app looks.',
    light: 'Light',
    dark: 'Dark',
    language: 'Language',
    languageDescription: 'Choose the app language.',
    savedAutomatically: 'Your choices are saved automatically.',
    settingsDescription: 'Manage language and appearance preferences.',
    adminRole: 'Administrator',
    userRole: 'User',
    settingsSaved: 'Setting saved',
    emailHint: 'Use Gmail, iCloud, or another email address.',
  },
  ru: {
    loginTitle: 'Войдите в аккаунт',
    registerTitle: 'Создайте новый аккаунт',
    login: 'Войти',
    register: 'Зарегистрироваться',
    name: 'Ваше имя',
    email: 'Адрес электронной почты',
    password: 'Пароль',
    showPassword: 'Показать пароль',
    hidePassword: 'Скрыть пароль',
    delete: 'Удалить',
    wait: 'Подождите...',
    genericError: 'Произошла ошибка',
    noAccount: 'Нет аккаунта?',
    hasAccount: 'Уже есть аккаунт?',
    shopNote: 'ShopX · Управление товарами',
    home: 'Главная',
    mainMenu: 'ГЛАВНОЕ МЕНЮ',
    dashboard: 'Панель',
    products: 'Товары',
    stats: 'Статистика',
    users: 'Пользователи',
    help: 'ПОМОЩЬ',
    settings: 'Настройки',
    logout: 'Выйти',
    allProducts: 'Все товары',
    productCatalog: 'Каталог товаров',
    manageInventory: 'Управляйте товарами на складе.',
    browseProducts: 'Просматривайте доступные товары.',
    searchProducts: 'Поиск товаров...',
    clear: 'Очистить',
    addProduct: 'Добавить товар',
    newProduct: 'Добавить новый товар',
    editProduct: 'Редактировать товар',
    productDetails: 'Введите данные товара.',
    uploadImage: 'Загрузить изображение',
    imageLimit: 'JPG, PNG или WEBP · До 5 МБ',
    productName: 'Название товара',
    productPlaceholder: 'Например: Ноутбук Lenovo',
    price: 'Цена',
    quantity: 'Количество',
    description: 'Описание (необязательно)',
    descriptionPlaceholder: 'Краткое описание товара...',
    cancel: 'Отмена',
    save: 'Сохранить',
    createProduct: 'Добавить товар',
    productAdded: 'Товар добавлен',
    productUpdated: 'Товар обновлён',
    productDeleted: 'Товар удалён',
    confirmDelete: 'удалить этот товар?',
    noProducts: 'Товары не найдены',
    emptyProducts: 'Пока здесь нет товаров.',
    loading: 'Загрузка...',
    itemCount: 'товаров',
    totalProducts: 'Всего товаров',
    totalQuantity: 'Общее количество',
    warehouseValue: 'Стоимость запасов',
    lowStock: 'Мало на складе',
    totalUsers: 'Пользователи',
    outOfStock: 'Нет в наличии',
    stockTotal: 'Всего товаров:',
    stockQuantity: 'Общее количество:',
    stockValue: 'Общая стоимость:',
    inventoryDashboard: 'Следите за работой магазина в одном месте.',
    recentProducts: 'Последние товары',
    seeAll: 'Показать все',
    usersDescription: 'Количество зарегистрированных пользователей.',
    userList: 'Список пользователей',
    usersEmpty: 'Зарегистрированные аккаунты появятся здесь.',
    available: 'В наличии',
    low: 'Заканчивается',
    unavailable: 'Нет в наличии',
    unit: 'шт.',
    itemPrice: 'Цена (сум)',
    itemQuantity: 'Количество',
    totalItemValue: 'Общая стоимость',
    theme: 'Оформление',
    themeDescription: 'Выберите оформление приложения.',
    light: 'Светлая',
    dark: 'Тёмная',
    language: 'Язык',
    languageDescription: 'Выберите язык приложения.',
    savedAutomatically: 'Выбор сохраняется автоматически.',
    settingsDescription: 'Настройте язык и оформление.',
    adminRole: 'Администратор',
    userRole: 'Пользователь',
    settingsSaved: 'Настройка сохранена',
    emailHint: 'Можно использовать Gmail, iCloud и другие адреса.',
  },
};

const apiErrors = {
  'Email yoki parol noto‘g‘ri': {
    en: 'The email or password is incorrect.',
    ru: 'Неверный адрес электронной почты или пароль.',
  },
  'Bu email allaqachon ro‘yxatdan o‘tgan': {
    en: 'This email address is already registered.',
    ru: 'Этот адрес электронной почты уже зарегистрирован.',
  },
  'Parol kamida 6 ta belgidan iborat bo‘lsin': {
    en: 'The password must be at least 6 characters long.',
    ru: 'Пароль должен содержать не менее 6 символов.',
  },
  'Ism bo‘sh bo‘lishi mumkin emas': {
    en: 'Name cannot be empty.',
    ru: 'Имя не может быть пустым.',
  },
  'Ism 120 belgidan oshmasin': {
    en: 'Name cannot be longer than 120 characters.',
    ru: 'Имя не должно превышать 120 символов.',
  },
  'Tizimga kiring': {
    en: 'Please sign in.',
    ru: 'Войдите в аккаунт.',
  },
  'Sessiya yaroqsiz yoki muddati tugagan': {
    en: 'Your session is invalid or has expired.',
    ru: 'Сеанс недействителен или истёк.',
  },
  'Foydalanuvchi topilmadi': {
    en: 'User not found.',
    ru: 'Пользователь не найден.',
  },
  'Bu amal faqat admin uchun': {
    en: 'This action is only available to administrators.',
    ru: 'Это действие доступно только администраторам.',
  },
  'Mahsulot topilmadi': {
    en: 'Product not found.',
    ru: 'Товар не найден.',
  },
  'Narx va miqdor manfiy bo‘lishi mumkin emas': {
    en: 'Price and quantity cannot be negative.',
    ru: 'Цена и количество не могут быть отрицательными.',
  },
  'Faqat rasm yuklash mumkin': {
    en: 'Only image files can be uploaded.',
    ru: 'Можно загружать только изображения.',
  },
  'Rasm hajmi 5 MB dan oshmasin': {
    en: 'Image size must not exceed 5 MB.',
    ru: 'Размер изображения не должен превышать 5 МБ.',
  },
  'Rasm JPG, PNG, WEBP yoki GIF bo‘lishi kerak': {
    en: 'Image must be JPG, PNG, WEBP, or GIF.',
    ru: 'Изображение должно быть в формате JPG, PNG, WEBP или GIF.',
  },
  'Rasm formati noto‘g‘ri': {
    en: 'Image format is not supported.',
    ru: 'Формат изображения не поддерживается.',
  },
};

function localizeError(detail, language) {
  if (typeof detail !== 'string') return labels[language].genericError;
  return apiErrors[detail]?.[language] || detail;
}

function formatMoney(value, language) {
  const locale = { uz: 'uz-UZ', en: 'en-US', ru: 'ru-RU' }[language];
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: 'UZS',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0);
}

async function request(path, options = {}, language = 'uz') {
  const token = localStorage.getItem('shopx_token');
  const headers = { ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }

  const response = await fetch(API + path, { ...options, headers });
  let data = {};
  try {
    data = await response.json();
  } catch {
    // Responses without a JSON body are handled by the generic error below.
  }
  if (!response.ok) {
    const error = new Error(localizeError(data.detail, language));
    error.status = response.status;
    throw error;
  }
  return data;
}

function App() {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('shopx_user'));
    } catch {
      return null;
    }
  });
  const [language, setLanguage] = useState(() => {
    const saved = localStorage.getItem('shopx_language');
    return languages.includes(saved) ? saved : 'uz';
  });
  const [theme, setTheme] = useState(() =>
    localStorage.getItem('shopx_theme') === 'dark' ? 'dark' : 'light',
  );
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [busy, setBusy] = useState(false);
  const [page, setPage] = useState('items');
  const [products, setProducts] = useState([]);
  const [stats, setStats] = useState({});
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [modal, setModal] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({
    name: '',
    price: '',
    quantity: '',
    description: '',
  });
  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState('');
  const [toast, setToast] = useState('');
  const toastTimer = useRef(null);
  const t = (key) => labels[language][key] || labels.uz[key] || key;
  const admin = user?.role === 'admin';

  useEffect(() => {
    localStorage.setItem('shopx_language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('shopx_theme', theme);
  }, [theme]);

  useEffect(() => {
    if (photoPreview.startsWith('blob:')) {
      return () => URL.revokeObjectURL(photoPreview);
    }
  }, [photoPreview]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  function notify(message) {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(''), 2800);
  }

  async function load(signal) {
    if (!user) return;
    setLoading(true);
    try {
      const result = await request(
        '/api/products?search=' + encodeURIComponent(search),
        { signal },
        language,
      );
      setProducts(result);
      if (admin) {
        setStats(await request('/api/admin/stats', { signal }, language));
      }
    } catch (error) {
      if (error.name !== 'AbortError') {
        notify(error.message);
        if (
          error.status === 401
        ) {
          logout();
        }
      }
    } finally {
      if (!signal || !signal.aborted) setLoading(false);
    }
  }

  useEffect(() => {
    if (!user) return undefined;
    const controller = new AbortController();
    const timer = setTimeout(() => load(controller.signal), 250);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [user, page, search]);

  async function authSubmit(event) {
    event.preventDefault();
    setAuthError('');
    setBusy(true);
    try {
      const isLogin = authMode === 'login';
      const data = await request(
        isLogin ? '/api/auth/login' : '/api/auth/register',
        {
          method: 'POST',
          body: JSON.stringify(
            isLogin ? { email: email.trim(), password } : {
              name: name.trim(),
              email: email.trim(),
              password,
            },
            language,
          ),
        },
      );
      localStorage.setItem('shopx_token', data.access_token);
      localStorage.setItem('shopx_user', JSON.stringify(data.user));
      setUser(data.user);
      setPage('items');
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setBusy(false);
    }
  }

  function logout() {
    localStorage.removeItem('shopx_token');
    localStorage.removeItem('shopx_user');
    setUser(null);
    setPassword('');
    setPage('items');
  }

  function openAdd() {
    setEditing(null);
    setForm({ name: '', price: '', quantity: '', description: '' });
    setPhoto(null);
    setPhotoPreview('');
    setModal(true);
  }

  function openEdit(product) {
    setEditing(product);
    setForm({
      name: product.name,
      price: product.price,
      quantity: product.quantity,
      description: product.description || '',
    });
    setPhoto(null);
    setPhotoPreview(product.image || '');
    setModal(true);
  }

  async function saveProduct(event) {
    event.preventDefault();
    const body = new FormData();
    Object.entries(form).forEach(([key, value]) => body.append(key, value));
    if (photo) body.append('image', photo);
    try {
      await request(
        editing ? `/api/products/${editing.id}` : '/api/products',
        { method: editing ? 'PUT' : 'POST', body },
        language,
      );
      setModal(false);
      notify(editing ? t('productUpdated') : t('productAdded'));
      load();
    } catch (error) {
      notify(error.message);
    }
  }

  async function deleteProduct(product) {
    if (!window.confirm(`“${product.name}” ${t('confirmDelete')}`)) return;
    try {
      await request(`/api/products/${product.id}`, { method: 'DELETE' }, language);
      notify(t('productDeleted'));
      load();
    } catch (error) {
      notify(error.message);
    }
  }

  const pageTitle =
    page === 'dashboard' ? t('dashboard') :
      page === 'stats' ? t('stats') :
        page === 'users' ? t('users') :
          page === 'settings' ? t('settings') : t('products');

  if (!user) {
    return (
      <div className="auth-shell" data-theme={theme}>
        <div className="decor d1" />
        <div className="decor d2" />
        <div className="decor d3" />
        <div className="auth-card">
          <div className="brand">
            <div className="brand-icon">
              <ShoppingBag size={35} fill="white" strokeWidth={1.7} />
            </div>
            <h1>ShopX</h1>
            <p>{authMode === 'login' ? t('loginTitle') : t('registerTitle')}</p>
          </div>
          <div className="auth-tabs">
            <button
              type="button"
              className={authMode === 'login' ? 'active' : ''}
              aria-pressed={authMode === 'login'}
              onClick={() => {
                setAuthMode('login');
                setAuthError('');
              }}
            >
              {t('login')}
            </button>
            <button
              type="button"
              className={authMode === 'register' ? 'active' : ''}
              aria-pressed={authMode === 'register'}
              onClick={() => {
                setAuthMode('register');
                setAuthError('');
              }}
            >
              {t('register')}
            </button>
          </div>
          <form onSubmit={authSubmit} className="auth-form">
            {authMode === 'register' && (
              <div className="field">
                <Users aria-hidden="true" />
                <input
                  autoComplete="name"
                  placeholder={t('name')}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                  minLength="2"
                  maxLength="120"
                />
              </div>
            )}
            <div className="field">
              <Mail aria-hidden="true" />
              <input
                type="email"
                name="email"
                inputMode="email"
                autoComplete="email"
                autoCapitalize="none"
                spellCheck="false"
                placeholder={t('email')}
                aria-label={t('email')}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>
            <div className="field">
              <Lock aria-hidden="true" />
              <input
                type={showPassword ? 'text' : 'password'}
                name="password"
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                placeholder={t('password')}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
                minLength="6"
                maxLength="128"
              />
              <button
                type="button"
                className="eye"
                aria-label={showPassword ? t('hidePassword') : t('showPassword')}
                aria-pressed={showPassword}
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>
            <p className="email-hint">{t('emailHint')}</p>
            {authError && <div className="error" role="alert">{authError}</div>}
            <button className="primary wide" disabled={busy}>
              {busy
                ? t('wait')
                : authMode === 'login' ? t('login') : t('register')}
              <ArrowRight size={20} />
            </button>
          </form>
          <div className="auth-foot">
            {authMode === 'login' ? t('noAccount') : t('hasAccount')}
            <button
              type="button"
              onClick={() => {
                setAuthMode(authMode === 'login' ? 'register' : 'login');
                setAuthError('');
              }}
            >
              {authMode === 'login' ? t('register') : t('login')}
            </button>
          </div>
          <div className="auth-note">{t('shopNote')}</div>
          <LanguageSelect language={language} setLanguage={setLanguage} t={t} />
        </div>
      </div>
    );
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <aside className="sidebar">
        <div className="side-brand">
          <div className="mini-logo"><ShoppingBag size={20} /></div>
          <b>ShopX</b>
        </div>
        <div className="side-search">
          <Search size={16} />
          <input
            aria-label={t('searchProducts')}
            placeholder={t('searchProducts')}
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
        <div className="nav-label">{t('mainMenu')}</div>
        <nav aria-label={t('mainMenu')}>
          <NavButton icon={<LayoutDashboard />} label={t('dashboard')} selected={page === 'dashboard'} onClick={() => setPage('dashboard')} />
          <NavButton icon={<Package />} label={t('products')} selected={page === 'items'} onClick={() => setPage('items')} />
          {admin && (
            <>
              <NavButton icon={<ChartNoAxesColumn />} label={t('stats')} selected={page === 'stats'} onClick={() => setPage('stats')} />
              <NavButton icon={<Users />} label={t('users')} selected={page === 'users'} onClick={() => setPage('users')} />
            </>
          )}
        </nav>
        <div className="nav-label extra">{t('help')}</div>
        <nav aria-label={t('settings')}>
          <NavButton icon={<Settings />} label={t('settings')} selected={page === 'settings'} onClick={() => setPage('settings')} />
        </nav>
        <div className="side-bottom">
          <div className="avatar">{(user.name || 'U')[0].toUpperCase()}</div>
          <div className="profile">
            <b>{user.name}</b>
            <small>{user.email}</small>
            <span>{admin ? t('adminRole') : t('userRole')}</span>
          </div>
          <button className="logout" title={t('logout')} aria-label={t('logout')} onClick={logout}>
            <LogOut size={18} />
          </button>
        </div>
      </aside>
      <main className="main">
        <header className="topbar">
          <div className="crumb">{t('home')} <span>/</span> {pageTitle}</div>
          <div className="top-actions">
            <div className="top-icon" aria-hidden="true"><Mail size={18} /></div>
            <div className="top-icon" aria-hidden="true"><Bell size={18} /><i /></div>
            <div className="top-user">{user.name}<ChevronDown size={15} /></div>
          </div>
        </header>
        <div className="content">
          {page === 'settings' ? (
            <SettingsPage
              language={language}
              setLanguage={setLanguage}
              theme={theme}
              setTheme={setTheme}
              t={t}
            />
          ) : (page === 'dashboard' || page === 'stats') && admin ? (
            <>
              <div className="page-head">
                <div>
                  <h2>{page === 'stats' ? t('stats') : t('dashboard')}</h2>
                  <p>{t('inventoryDashboard')}</p>
                </div>
                <button className="primary" onClick={openAdd}>
                  <Plus size={17} /> {t('addProduct')}
                </button>
              </div>
              <Stats stats={stats} t={t} language={language} />
              <div className="section-title">
                <h3>{t('recentProducts')}</h3>
                <button className="text-btn" onClick={() => setPage('items')}>
                  {t('seeAll')} <ArrowRight size={15} />
                </button>
              </div>
              <ProductGrid
                products={products.slice(0, 4)}
                admin={admin}
                openEdit={openEdit}
                deleteProduct={deleteProduct}
                loading={loading}
                t={t}
                language={language}
              />
            </>
          ) : page === 'users' && admin ? (
            <>
              <div className="page-head">
                <div><h2>{t('users')}</h2><p>{t('usersDescription')}</p></div>
              </div>
              <div className="stat-grid">
                <StatCard icon={<Users />} label={t('totalUsers')} value={stats.total_users || 0} />
              </div>
              <div className="empty-state">
                <Users size={30} />
                <b>{t('userList')}</b>
                <span>{t('usersEmpty')}</span>
              </div>
            </>
          ) : (
            <>
              <div className="page-head">
                <div>
                  <h2>{admin ? t('allProducts') : t('productCatalog')}</h2>
                  <p>{admin ? t('manageInventory') : t('browseProducts')}</p>
                </div>
                {admin && (
                  <button className="primary" onClick={openAdd}>
                    <Plus size={17} /> {t('addProduct')}
                  </button>
                )}
              </div>
              <div className="toolbar">
                <div className="searchbox">
                  <Search size={17} />
                  <input
                    aria-label={t('searchProducts')}
                    placeholder={t('searchProducts')}
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
                <div className="toolbar-right">
                  <span>{products.length} {t('itemCount')}</span>
                  <button className="filter-btn" onClick={() => setSearch('')}>
                    <Filter size={16} /> {t('clear')}
                  </button>
                </div>
              </div>
              {admin && (
                <div className="inventory-summary">
                  {t('stockTotal')} <b>{stats.total_products ?? products.length}</b>
                  <span /> {t('stockQuantity')} <b>{stats.total_quantity || 0} {t('unit')}</b>
                  <span /> {t('stockValue')} <b>{formatMoney(stats.total_value, language)}</b>
                </div>
              )}
              <ProductGrid
                products={products}
                admin={admin}
                openEdit={openEdit}
                deleteProduct={deleteProduct}
                loading={loading}
                t={t}
                language={language}
              />
            </>
          )}
        </div>
      </main>
      {modal && (
        <div
          className="modal-backdrop"
          onMouseDown={(event) => event.target === event.currentTarget && setModal(false)}
        >
          <form className="modal" onSubmit={saveProduct}>
            <div className="modal-head">
              <div>
                <h3>{editing ? t('editProduct') : t('newProduct')}</h3>
                <p>{t('productDetails')}</p>
              </div>
              <button type="button" className="close" aria-label={t('cancel')} onClick={() => setModal(false)}>
                <X />
              </button>
            </div>
            <label className="upload-box">
              {photoPreview ? (
                <img
                  src={
                    photoPreview.startsWith('blob:') || photoPreview.startsWith('http')
                      ? photoPreview
                      : API + photoPreview
                  }
                  alt={t('uploadImage')}
                />
              ) : (
                <>
                  <ImagePlus size={28} />
                  <b>{t('uploadImage')}</b>
                  <small>{t('imageLimit')}</small>
                </>
              )}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                aria-label={t('uploadImage')}
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) {
                    setPhoto(file);
                    setPhotoPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </label>
            <label className="input-label">
              {t('productName')}
              <input
                required
                maxLength="180"
                placeholder={t('productPlaceholder')}
                value={form.name}
                onChange={(event) => setForm({ ...form, name: event.target.value })}
              />
            </label>
            <div className="form-row">
              <label className="input-label">
                {t('itemPrice')}
                <input
                  required
                  type="number"
                  min="0"
                  step="any"
                  placeholder="0"
                  value={form.price}
                  onChange={(event) => setForm({ ...form, price: event.target.value })}
                />
              </label>
              <label className="input-label">
                {t('itemQuantity')}
                <input
                  required
                  type="number"
                  min="0"
                  step="1"
                  placeholder="0"
                  value={form.quantity}
                  onChange={(event) => setForm({ ...form, quantity: event.target.value })}
                />
              </label>
            </div>
            <label className="input-label">
              {t('description')}
              <textarea
                rows="3"
                maxLength="1000"
                placeholder={t('descriptionPlaceholder')}
                value={form.description}
                onChange={(event) => setForm({ ...form, description: event.target.value })}
              />
            </label>
            <div className="modal-actions">
              <button type="button" className="outline" onClick={() => setModal(false)}>
                {t('cancel')}
              </button>
              <button className="primary">
                <Plus size={17} /> {editing ? t('save') : t('createProduct')}
              </button>
            </div>
          </form>
        </div>
      )}
      {toast && <div className="toast" role="status"><CheckCircle2 size={18} />{toast}</div>}
    </div>
  );
}

function NavButton({ icon, label, selected, onClick }) {
  return (
    <button
      type="button"
      className={selected ? 'selected' : ''}
      aria-label={label}
      aria-current={selected ? 'page' : undefined}
      title={label}
      onClick={onClick}
    >
      {icon}<span>{label}</span>
    </button>
  );
}

function LanguageSelect({ language, setLanguage, t }) {
  return (
    <label className="language-select">
      <Globe2 size={16} />
      <span className="visually-hidden">{t('language')}</span>
      <select value={language} onChange={(event) => setLanguage(event.target.value)}>
        <option value="uz">O‘zbekcha</option>
        <option value="en">English</option>
        <option value="ru">Русский</option>
      </select>
    </label>
  );
}

function SettingsPage({ language, setLanguage, theme, setTheme, t }) {
  return (
    <>
      <div className="page-head">
        <div><h2>{t('settings')}</h2><p>{t('settingsDescription')}</p></div>
      </div>
      <div className="settings-grid">
        <section className="settings-card">
          <div className="settings-card-heading">
            <Sun size={20} />
            <div><h3>{t('theme')}</h3><p>{t('themeDescription')}</p></div>
          </div>
          <div className="theme-options">
            <button
              type="button"
              className={theme === 'light' ? 'active' : ''}
              aria-pressed={theme === 'light'}
              onClick={() => setTheme('light')}
            >
              <Sun size={19} /> {t('light')}
            </button>
            <button
              type="button"
              className={theme === 'dark' ? 'active' : ''}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme('dark')}
            >
              <Moon size={19} /> {t('dark')}
            </button>
          </div>
        </section>
        <section className="settings-card">
          <div className="settings-card-heading">
            <Globe2 size={20} />
            <div><h3>{t('language')}</h3><p>{t('languageDescription')}</p></div>
          </div>
          <LanguageSelect language={language} setLanguage={setLanguage} t={t} />
        </section>
      </div>
      <p className="settings-hint">{t('savedAutomatically')}</p>
    </>
  );
}

function Stats({ stats, t, language }) {
  return (
    <div className="stat-grid">
      <StatCard icon={<Package />} label={t('totalProducts')} value={stats.total_products || 0} tone="purple" />
      <StatCard icon={<Boxes />} label={t('totalQuantity')} value={stats.total_quantity || 0} tone="blue" />
      <StatCard icon={<Wallet />} label={t('warehouseValue')} value={formatMoney(stats.total_value, language)} tone="green" />
      <StatCard icon={<AlertTriangle />} label={t('lowStock')} value={stats.low_stock || 0} tone="orange" />
      <StatCard icon={<Users />} label={t('totalUsers')} value={stats.total_users || 0} tone="pink" />
      <StatCard icon={<AlertTriangle />} label={t('outOfStock')} value={stats.out_of_stock || 0} tone="red" />
    </div>
  );
}

function StatCard({ icon, label, value, tone = 'purple' }) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>{icon}</div>
      <div><small>{label}</small><strong>{value}</strong></div>
    </div>
  );
}

function ProductGrid({ products, admin, openEdit, deleteProduct, loading, t, language }) {
  if (loading) return <div className="empty-state">{t('loading')}</div>;
  if (!products.length) {
    return (
      <div className="empty-state">
        <Package size={34} />
        <b>{t('noProducts')}</b>
        <span>{t('emptyProducts')}</span>
      </div>
    );
  }
  return (
    <div className="product-grid">
      {products.map((product) => (
        <article className="product-card" key={product.id}>
          <div className="product-image">
            {product.image ? (
              <img
                src={product.image.startsWith('http') ? product.image : API + product.image}
                alt={product.name}
              />
            ) : (
              <div className="image-placeholder"><ShoppingBag size={42} /></div>
            )}
            <span
              className={`stock ${
                product.quantity === 0 ? 'out' : product.quantity <= 5 ? 'low' : 'in'
              }`}
            >
              {product.quantity === 0
                ? t('unavailable')
                : product.quantity <= 5 ? t('low') : t('available')}
            </span>
          </div>
          <div className="product-info">
            <small className="sku">SKU-{String(product.id).padStart(5, '0')}</small>
            <h3>{product.name}</h3>
            {product.description && <p className="desc">{product.description}</p>}
            <div className="product-meta">
              <div><small>{t('price')}</small><b>{formatMoney(product.price, language)}</b></div>
              <div><small>{t('quantity')}</small><b>{product.quantity} {t('unit')}</b></div>
            </div>
            <div className="product-value">
              <span>{t('totalItemValue')}</span>
              <b>{formatMoney(product.price * product.quantity, language)}</b>
            </div>
            {admin && (
              <div className="product-actions">
                <button type="button" onClick={() => openEdit(product)}>
                  <Edit3 size={14} /> {t('editProduct')}
                </button>
                <button type="button" className="delete" onClick={() => deleteProduct(product)}>
                  <Trash2 size={14} /> {t('delete')}
                </button>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
