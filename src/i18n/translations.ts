export const locales = ['es', 'en'] as const
export type Locale = (typeof locales)[number]

export type TranslationDictionary = {
  access: string
  accountCreate: string
  email: string
  password: string
  showPassword: string
  loginTitle: string
  loginButton: string
  loggingIn: string
  sessionStarted: string
  sessionError: string
  heroBadge: string
  heroTitle: string
  heroDescription: string
  languageLabel: string
  languageEs: string
  languageEn: string
  secureRegistration: string
  registerTitle: string
  registerSubtitle: string
  stepProperty: string
  stepRole: string
  stepAccount: string
  whatRegister: string
  propertyHouse: string
  propertyApartment: string
  propertyHouseDescription: string
  propertyApartmentDescription: string
  roleOwner: string
  roleRenter: string
  roleBuildingAdmin: string
  accountData: string
  fullName: string
  phone: string
  phoneCountry: string
  passwordStrength: string
  back: string
  continue: string
  createAccountAction: string
  creatingAccount: string
  alreadyHaveAccount: string
  signIn: string
  accountCreated: string
  accountCreationError: string
  hidePassword: string
  showPasswordToggle: string
  passwordMinLength: string
  passwordUppercase: string
  passwordNumber: string
  fullNameRequired: string
  emailRequired: string
  phoneRequired: string
  notValidEmail: string
  invalidPhone: string
  b2bDashboardLoadingLabel: string
  b2bLoadingHealth: string
  b2bDashboardLoadError: string
  retry: string
  b2bDashboardTitle: string
  deviceHealthOverview: string
  totalDevices: string
  online: string
  offline: string
  alerts: string
  byFloor: string
  byTower: string
  noDataAvailable: string
  devices: string
  onlineCount: string
  offlineCount: string
  alertCount: string
  buildingSupervisor: string
  buildingManagement: string
  activateCommonAlarms: string
  searchUnitResident: string
  filterUnitsByStatus: string
  all: string
  safe: string
  inAlert: string
  loadingUnits: string
  noUnitsMatch: string
  units: string
  previousPage: string
  nextPage: string
  bulkDeviceRegistration: string
  bulkUploadDescription: string
  buildingId: string
  selectCsvJson: string
  csvColumnsHelp: string
  downloadTemplate: string
  fileReadError: string
  invalidBulkFileAndBuilding: string
  devicesRegistered: string
  deviceFileRegistrationError: string
  commonAlarmsActivated: string
  commonAlarmsActivationError: string
  validRows: string
  invalidRows: string
  row: string
  noDeviceCode: string
  noAlias: string
  noMacAddress: string
  ready: string
  serverRejectedRows: string
  registerDevicesFromFile: string
  registering: string
  finalConfirmation: string
  commonAlarmsWarning: string
  confirmBuildingWideAlarm: string
  cancel: string
  activateNow: string
  activating: string
  fileEmpty: string
  csvHeaderError: string
  noDevicesToRegister: string
  jsonMustBeDeviceList: string
  missingDeviceCode: string
  missingMacAddress: string
  invalidMacAddress: string
  missingDeviceAlias: string
  csvWrongColumnCount: string
  b2bUnit: string
  b2bResident: string
  b2bStatus: string
  logout: string
}

export const translations: Record<Locale, TranslationDictionary> = {
  es: {
    access: 'Acceso',
    accountCreate: 'Crear cuenta',
    email: 'Correo',
    password: 'Contraseña',
    showPassword: 'Mostrar u ocultar contraseña',
    loginTitle: 'Iniciar sesión',
    loginButton: 'Entrar al panel',
    loggingIn: 'Iniciando...',
    sessionStarted: 'Sesión iniciada',
    sessionError: 'No fue posible iniciar sesión. Verifica tus credenciales o el backend.',
    heroBadge: 'Evacuación sísmica con acción local y segura',
    heroTitle: 'Monitorea la seguridad de tu hogar.',
    heroDescription:
      'Cierra puertas, enciende luces de emergencia y supervisa cada nodo del ecosistema IoT en tiempo real.',
    languageLabel: 'Idioma',
    languageEs: 'ES',
    languageEn: 'EN',
    secureRegistration: 'Registro seguro',
    registerTitle: 'Crea tu cuenta QuakExit',
    registerSubtitle: 'Configura tu experiencia de evacuación en pocos pasos.',
    stepProperty: 'Propiedad',
    stepRole: 'Rol',
    stepAccount: 'Cuenta',
    whatRegister: '¿Qué vas a registrar?',
    propertyHouse: 'Casa',
    propertyApartment: 'Departamento',
    propertyHouseDescription: 'Controla puertas y dispositivos de tu casa.',
    propertyApartmentDescription: 'Configura tu espacio dentro de un edificio.',
    roleOwner: 'Propietario',
    roleRenter: 'Inquilino',
    roleBuildingAdmin: 'Administrador de Torre',
    accountData: 'Datos de tu cuenta',
    fullName: 'Nombre completo',
    phone: 'Teléfono',
    phoneCountry: 'Código telefónico',
    passwordStrength: 'Fortaleza de contraseña',
    back: 'Atrás',
    continue: 'Continuar',
    createAccountAction: 'Crear cuenta',
    creatingAccount: 'Creando cuenta...',
    alreadyHaveAccount: '¿Ya tienes cuenta?',
    signIn: 'Inicia sesión',
    accountCreated: 'Cuenta creada correctamente',
    accountCreationError: 'La cuenta no pudo crearse. Intenta nuevamente.',
    hidePassword: 'Ocultar contraseña',
    showPasswordToggle: 'Mostrar contraseña',
    passwordMinLength: 'Usa al menos 8 caracteres',
    passwordUppercase: 'Incluye al menos una mayúscula',
    passwordNumber: 'Incluye al menos un número',
    fullNameRequired: 'Ingresa tu nombre completo',
    emailRequired: 'Ingresa un correo válido',
    phoneRequired: 'Selecciona un código telefónico',
    notValidEmail: 'Ingresa un correo válido',
    invalidPhone: 'Ingresa entre 6 y 14 dígitos',
    b2bDashboardLoadingLabel: 'Cargando dashboard del edificio',
    b2bLoadingHealth: 'Cargando estado del edificio...',
    b2bDashboardLoadError: 'No se pudo cargar el dashboard del edificio.',
    retry: 'Reintentar',
    b2bDashboardTitle: 'Dashboard B2B del edificio',
    deviceHealthOverview: 'Resumen de salud de dispositivos',
    totalDevices: 'Dispositivos totales',
    online: 'En línea',
    offline: 'Desconectados',
    alerts: 'Alertas',
    byFloor: 'Por piso',
    byTower: 'Por torre',
    noDataAvailable: 'No hay datos disponibles.',
    devices: 'dispositivos',
    onlineCount: 'En línea',
    offlineCount: 'Desconectados',
    alertCount: 'Alertas',
    buildingSupervisor: 'Administrador de torre',
    buildingManagement: 'Gestión del edificio',
    activateCommonAlarms: 'Activar alarmas comunes',
    searchUnitResident: 'Buscar departamento o residente',
    filterUnitsByStatus: 'Filtrar departamentos por estado',
    all: 'Todos',
    safe: 'Seguros',
    inAlert: 'En alerta',
    loadingUnits: 'Cargando unidades...',
    noUnitsMatch: 'No hay departamentos que coincidan con la búsqueda.',
    units: 'departamentos',
    previousPage: 'Página anterior',
    nextPage: 'Página siguiente',
    bulkDeviceRegistration: 'Registro masivo de dispositivos',
    bulkUploadDescription: 'Revisa el archivo antes de registrar dispositivos en el edificio seleccionado.',
    buildingId: 'ID del edificio',
    selectCsvJson: 'Seleccionar CSV o JSON',
    csvColumnsHelp: 'Columnas CSV: deviceCode, macAddress, alias.',
    downloadTemplate: 'Descargar plantilla',
    fileReadError: 'No se pudo leer el archivo. Revisa el formato e inténtalo nuevamente.',
    invalidBulkFileAndBuilding: 'Selecciona un archivo y un buildingId válidos, y corrige las filas indicadas.',
    devicesRegistered: 'dispositivos registrados correctamente.',
    deviceFileRegistrationError: 'No se pudo registrar el archivo de dispositivos.',
    commonAlarmsActivated: 'Alarmas comunes activadas para',
    commonAlarmsActivationError: 'No se pudieron activar las alarmas comunes.',
    validRows: 'válidas',
    invalidRows: 'inválidas',
    row: 'Fila',
    noDeviceCode: 'Sin código',
    noAlias: 'Sin alias',
    noMacAddress: 'Sin dirección MAC',
    ready: 'Lista',
    serverRejectedRows: 'El servidor rechazó estas filas:',
    registerDevicesFromFile: 'Registrar dispositivos del archivo',
    registering: 'Registrando...',
    finalConfirmation: 'Confirmación final',
    commonAlarmsWarning: 'Se notificará a todos los departamentos y se activarán las alarmas del edificio.',
    confirmBuildingWideAlarm: 'Esta acción afectará a todo el edificio. ¿Deseas continuar?',
    cancel: 'Cancelar',
    activateNow: 'Activar ahora',
    activating: 'Activando...',
    fileEmpty: 'El archivo está vacío.',
    csvHeaderError: 'La primera fila debe contener: deviceCode,macAddress,alias.',
    noDevicesToRegister: 'El archivo no contiene dispositivos para registrar.',
    jsonMustBeDeviceList: 'El JSON debe ser una lista de dispositivos.',
    missingDeviceCode: 'Falta el código del dispositivo.',
    missingMacAddress: 'Falta la dirección MAC.',
    invalidMacAddress: 'La dirección MAC no es válida.',
    missingDeviceAlias: 'Falta el alias del dispositivo.',
    csvWrongColumnCount: 'La fila debe tener exactamente 3 columnas.',
    b2bUnit: 'Departamento',
    b2bResident: 'Residente',
    b2bStatus: 'Estado',
    logout: 'Cerrar sesión',
  },
  en: {
    access: 'Access',
    accountCreate: 'Create account',
    email: 'Email',
    password: 'Password',
    showPassword: 'Show or hide password',
    loginTitle: 'Sign in',
    loginButton: 'Enter dashboard',
    loggingIn: 'Signing in...',
    sessionStarted: 'Session started',
    sessionError: 'Unable to sign in. Please verify your credentials or the backend.',
    heroBadge: 'Seismic evacuation with safe local action',
    heroTitle: 'Monitor your home safety.',
    heroDescription:
      'Close doors, switch on emergency lights and supervise every node of the IoT ecosystem in real time.',
    languageLabel: 'Language',
    languageEs: 'ES',
    languageEn: 'EN',
    secureRegistration: 'Secure registration',
    registerTitle: 'Create your QuakExit account',
    registerSubtitle: 'Set up your evacuation experience in a few steps.',
    stepProperty: 'Property',
    stepRole: 'Role',
    stepAccount: 'Account',
    whatRegister: 'What are you registering?',
    propertyHouse: 'House',
    propertyApartment: 'Apartment',
    propertyHouseDescription: 'Control doors and devices across your home.',
    propertyApartmentDescription: 'Set up your space inside a building.',
    roleOwner: 'Owner',
    roleRenter: 'Renter',
    roleBuildingAdmin: 'Building Administrator',
    accountData: 'Account details',
    fullName: 'Full name',
    phone: 'Phone',
    phoneCountry: 'Phone code',
    passwordStrength: 'Password strength',
    back: 'Back',
    continue: 'Continue',
    createAccountAction: 'Create account',
    creatingAccount: 'Creating account...',
    alreadyHaveAccount: 'Already have an account?',
    signIn: 'Sign in',
    accountCreated: 'Account created successfully',
    accountCreationError: 'The account could not be created. Please try again.',
    hidePassword: 'Hide password',
    showPasswordToggle: 'Show password',
    passwordMinLength: 'Use at least 8 characters',
    passwordUppercase: 'Include at least one uppercase letter',
    passwordNumber: 'Include at least one number',
    fullNameRequired: 'Enter your full name',
    emailRequired: 'Enter a valid email address',
    phoneRequired: 'Select a phone code',
    notValidEmail: 'Enter a valid email address',
    invalidPhone: 'Enter between 6 and 14 digits',
    b2bDashboardLoadingLabel: 'Loading building dashboard',
    b2bLoadingHealth: 'Loading building health...',
    b2bDashboardLoadError: 'The building dashboard could not be loaded.',
    retry: 'Retry',
    b2bDashboardTitle: 'B2B building dashboard',
    deviceHealthOverview: 'Device health overview',
    totalDevices: 'Total devices',
    online: 'Online',
    offline: 'Offline',
    alerts: 'Alerts',
    byFloor: 'By floor',
    byTower: 'By tower',
    noDataAvailable: 'No data available.',
    devices: 'devices',
    onlineCount: 'Online',
    offlineCount: 'Offline',
    alertCount: 'Alerts',
    buildingSupervisor: 'Building supervisor',
    buildingManagement: 'Building management',
    activateCommonAlarms: 'Activate common alarms',
    searchUnitResident: 'Search unit or resident',
    filterUnitsByStatus: 'Filter units by status',
    all: 'All',
    safe: 'Safe',
    inAlert: 'In alert',
    loadingUnits: 'Loading units...',
    noUnitsMatch: 'No units match your search.',
    units: 'units',
    previousPage: 'Previous page',
    nextPage: 'Next page',
    bulkDeviceRegistration: 'Bulk device registration',
    bulkUploadDescription: 'Review the file before registering devices in the selected building.',
    buildingId: 'Building ID',
    selectCsvJson: 'Select CSV or JSON',
    csvColumnsHelp: 'CSV columns: deviceCode, macAddress, alias.',
    downloadTemplate: 'Download template',
    fileReadError: 'The file could not be read. Check its format and try again.',
    invalidBulkFileAndBuilding: 'Choose a valid file and building ID, and fix all reported rows.',
    devicesRegistered: 'devices registered successfully.',
    deviceFileRegistrationError: 'The device file could not be registered.',
    commonAlarmsActivated: 'Common alarms activated for',
    commonAlarmsActivationError: 'Could not activate common alarms.',
    validRows: 'valid',
    invalidRows: 'invalid',
    row: 'Row',
    noDeviceCode: 'No device code',
    noAlias: 'No alias',
    noMacAddress: 'No MAC address',
    ready: 'Ready',
    serverRejectedRows: 'The server rejected these rows:',
    registerDevicesFromFile: 'Register devices from file',
    registering: 'Registering...',
    finalConfirmation: 'Final confirmation',
    commonAlarmsWarning: 'All units will be notified and the building alarms will be activated.',
    confirmBuildingWideAlarm: 'This action affects the entire building. Continue?',
    cancel: 'Cancel',
    activateNow: 'Activate now',
    activating: 'Activating...',
    fileEmpty: 'The file is empty.',
    csvHeaderError: 'The first row must contain: deviceCode,macAddress,alias.',
    noDevicesToRegister: 'The file contains no devices to register.',
    jsonMustBeDeviceList: 'The JSON file must contain a list of devices.',
    missingDeviceCode: 'Device code is required.',
    missingMacAddress: 'MAC address is required.',
    invalidMacAddress: 'The MAC address is invalid.',
    missingDeviceAlias: 'Device alias is required.',
    csvWrongColumnCount: 'The row must contain exactly 3 columns.',
    b2bUnit: 'Unit',
    b2bResident: 'Resident',
    b2bStatus: 'Status',
    logout: 'Log out',
  },
}
