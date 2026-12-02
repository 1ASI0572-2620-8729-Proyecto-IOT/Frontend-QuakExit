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
  loadingHomeConfig: string
  securityResident: string
  smsActive: string
  smsInactive: string
  phoneCode: string
  sampleContactName: string
  sampleRelationship: string
  statusCritical: string
  statusLow: string
  statusOk: string
  planEssentialName: string
  planPlusName: string
  planBuildingName: string
  planEnterpriseName: string
  consult: string
  subscriptionActive: string
  subscriptionCancelled: string
  subscriptionExpired: string
  subscriptionPending: string
  operationsCenter: string
  auditNotificationsReports: string
  operationsIntro: string
  notificationTab: string
  configureNotifications: string
  auditTab: string
  auditTabDescription: string
  reportsTab: string
  reportsTabDescription: string
  maintenanceTab: string
  maintenanceTabDescription: string
  operationsModules: string
  notificationPreferences: string
  mobilePushNotifications: string
  registerMobilePushToken: string
  mobileDeviceToken: string
  pastePushToken: string
  registerToken: string
  registeredTokenId: string
  deactivate: string
  notificationHistory: string
  filterNotificationHistory: string
  channel: string
  status: string
  sent: string
  failed: string
  retried: string
  simulation: string
  apply: string
  systemAudit: string
  auditDescription: string
  userId: string
  action: string
  optionalAction: string
  entityType: string
  from: string
  until: string
  filter: string
  totalEvents: string
  operationalReports: string
  reportsDescription: string
  earthquakes: string
  drills: string
  falseAlarms: string
  maintenanceAlerts: string
  maintenanceDescription: string
  open: string
  acknowledged: string
  resolved: string
  lowBattery: string
  disconnected: string
  loadingAlerts: string
  noAlertsForFilters: string
  maintenance: string
  acknowledge: string
  resolutionNote: string
  resolve: string
  loadingData: string
  noRecordsForFilters: string
  noDate: string
  preferencesUpdated: string
  preferencesUpdateError: string
  pushTokenRegistered: string
  pushTokenRegisterError: string
  pushTokenDeactivated: string
  pushTokenDeactivateError: string
  alertAcknowledged: string
  alertAcknowledgeError: string
  alertResolved: string
  alertResolveError: string
  bulkAlarms: string
  deviceOffline: string
  activeDevices: string
  message: string
  createdAt: string
  deviceId: string
  deviceRegistered: string
  deviceRegistrationError: string
  emergencyDeviceTest: string
  emergencyDeviceTestConfirm: string
  emergencyDeviceTestWarning: string
  emergencyDeviceTestSubmitting: string
  emergencyDeviceTestConfirmAction: string
  emergencyDeviceTestPending: string
  emergencyDeviceTestRequested: string
  emergencyDeviceTestError: string
  userName: string
  entityId: string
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
  statusNormal: string
  systemStatus: string
  connectivity: string
  devicesOnline: string
  minimumBattery: string
  activeAlerts: string
  lastConnection: string
  deviceAlerts: string
  dashboardDataLoading: string
  dashboardDataUnavailable: string
  systemNeedsAttention: string
  noTelemetryData: string
  onlineDeviceCount: string
  monitoredZonesCount: string
  activeLightsCount: string
  layoutReady: string
  layoutNotConfigured: string
  locks: string
  lights: string
  accelerometer: string
  monitoring: string
  connected: string
  home: string
  digitalTwinHome: string
  playEvacuation: string
  iotServices: string
  onlineStatus: string
  emergencies: string
  recentSeismicEvents: string
  viewAlert: string
  simulateSeismicReading: string
  selectLinkedDevice: string
  device: string
  loadingDevices: string
  noLinkedDevices: string
  selectDevice: string
  dateTime: string
  accelerationX: string
  accelerationY: string
  accelerationZ: string
  frequencyHz: string
  batteryPercent: string
  sending: string
  sendReading: string
  activeAlert: string
  severity: string
  maxAcceleration: string
  smsNotificationsSent: string
  reviewEvacuationRoutes: string
  falseAlarmReason: string
  close: string
  falseAlarm: string
  eventStatus: string
  sms: string
  seismicReadingSent: string
  seismicReadingSendError: string
  falseAlarmMarked: string
  falseAlarmMarkError: string
  stateOfHome: string
  hubBatteries: string
  devicesNeedAttention: string
  batteryStatusUnavailable: string
  emergencySupportNetwork: string
  emergencyContacts: string
  emergencyContactsLoadError: string
  maxFiveContacts: string
  internationalPhoneFormat: string
  loadingContacts: string
  noEmergencyContacts: string
  name: string
  relationshipOptional: string
  receiveSmsNotifications: string
  saving: string
  addContact: string
  saveContactError: string
  invalidEmergencyContact: string
  latestEarthquake: string
  recordedMagnitude: string
  epicenter: string
  depth: string
  occurred: string
  now: string
  minutesAgo: string
  hoursAgo: string
  earthquakesLoading: string
  earthquakesRealtime: string
  earthquakesLoadError: string
  checkConnectionRetry: string
  noRecentEarthquakes: string
  noReportedEventsPeru: string
  nationalMonitoring: string
  cachedData: string
  refreshInterval: string
  refreshEarthquakes: string
  magnitudeInPeru: string
  chartType: string
  barChart: string
  lineChart: string
  magnitude: string
  homeTwinImage: string
  monitoredZones: string
  evacuationReady: string
  activeLights: string
  safeOperation: string
  evacuationDrill: string
  testEvacuationDevices: string
  homeConfiguration: string
  levelsAndDevices: string
  evacuation: string
  itemName: string
  removeItem: string
  unlocked: string
  type: string
  space: string
  door: string
  deviceIds: string
  addItem: string
  addLevel: string
  floor: string
  systemAdminLayoutDescription: string
  systemAdminLayoutLoading: string
  systemAdminLayoutLoadError: string
  systemAdminLayoutSaved: string
  systemAdminLayoutSaveError: string
  systemAdminSavingLayout: string
  systemAdminFloorName: string
  systemAdminFloorNumber: string
  systemAdminRemoveFloor: string
  systemAdminAddFloor: string
  systemAdminRoomName: string
  systemAdminRoomType: string
  systemAdminAssignedDevices: string
  systemAdminAddRoom: string
  systemAdminRemoveRoom: string
  systemAdminNoDevices: string
  systemAdminDevicesLoadError: string
  systemAdminDuplicateFloor: string
  systemAdminDuplicateDevice: string
  moveLevelUp: string
  moveLevelDown: string
  deleteFloor: string
  deleteFloorConfirm: string
  deleteItemConfirm: string
  homeConfigLoadError: string
  noLayoutConfigured: string
  createHomeStructure: string
  createMyLayout: string
  destination: string
  myHome: string
  commonAreas: string
  cancelEditing: string
  save: string
  edit: string
  evacuationAlarmActive: string
  devicesSimulationMode: string
  simulationComplete: string
  simulationFinishedIn30Seconds: string
  devicesResponded: string
  someDevicesDidNotRespond: string
  simulationInProgress: string
  startSimulation: string
  startSimulationQuestion: string
  simulationStartsFor30Seconds: string
  confirmSimulation: string
  planEssentialDescription: string
  planPlusDescription: string
  planBuildingDescription: string
  planEnterpriseDescription: string
  featureManualSimulations: string
  featureCommonAreaSimulations: string
  featurePropertyConfiguration: string
  featureDeviceStatus: string
  featureDeviceControl: string
  featureBuildingManagement: string
  featureResidentManagement: string
  devicesLoadError: string
  eventActive: string
  eventDetected: string
  eventResolved: string
  eventFalseAlarm: string
  severityCritical: string
  severityHigh: string
  severityMedium: string
  severityLow: string
  newSpace: string
  alarmSoundActive: string
  stateOnline: string
  stateOffline: string
  stateOpen: string
  stateClosed: string
  batteryLabel: string
  pushChannel: string
  whatsappChannel: string
  mainNavigation: string
  mobileMenu: string
  openMenu: string
  closeMenu: string
  switchToSpanish: string
  switchToEnglish: string
  dashboardHeading: string
  roleHomeowner: string
  roleB2bAdmin: string
  roleSystemAdmin: string
  alertDescription: string
  deviceStatusAlert: string
  deviceStatusSleeping: string
  lockLocked: string
  lockUnlocked: string
  lightOn: string
  lightOff: string
  powerNormal: string
  powerDeepSleep: string
  registrationProgress: string
  noRole: string
  selectBuildingToViewDashboard: string
  towerFilter: string
  allTowers: string
  floorFilter: string
  allFloors: string
  departments: string
  onlinePercentage: string
  building: string
  loadingBuildings: string
  noBuildingsAvailable: string
  buildingsLoadError: string
  scheduleDrill: string
  scheduledAt: string
  description: string
  schedulingDrill: string
  scheduledDrills: string
  loadingScheduledDrills: string
  scheduledDrillsLoadError: string
  noScheduledDrills: string
  drillScheduled: string
  drillScheduleError: string
  selectBuildingAndScheduleDate: string
  csvImportSuccess: string
  schedulePending: string
  scheduleExecuted: string
  scheduleCancelled: string
  analytics: string
  responseMetrics: string
  responseMetricsLoadError: string
  loadingAnalytics: string
  averageResponseTime: string
  p95ResponseTime: string
  complianceUnderFiveSeconds: string
  responseLatencyChart: string
  latency: string
  batteryByDevice: string
  batteryMetricsLoadError: string
  loadingBatteryMetrics: string
  noBatteryMetrics: string
  batteryChart: string
  minimumMagnitude: string
  region: string
  regionPlaceholder: string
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
    loadingHomeConfig: 'Cargando configuración del hogar',
    securityResident: 'Seguridad del residente',
    smsActive: 'SMS activo',
    smsInactive: 'SMS inactivo',
    phoneCode: 'Código telefónico',
    sampleContactName: 'Ej. María Pérez',
    sampleRelationship: 'Ej. Madre, vecino',
    statusCritical: 'Crítico',
    statusLow: 'Bajo',
    statusOk: 'Correcto',
    planEssentialName: 'Cloud Essential',
    planPlusName: 'Cloud Plus',
    planBuildingName: 'Cloud Building',
    planEnterpriseName: 'Cloud Enterprise',
    consult: 'Consultar',
    subscriptionActive: 'Activa',
    subscriptionCancelled: 'Cancelada',
    subscriptionExpired: 'Vencida',
    subscriptionPending: 'Pendiente',
    operationsCenter: 'Centro operativo',
    auditNotificationsReports: 'Auditoría, avisos y reportes',
    operationsIntro: 'Este es el centro de seguimiento de QuakExit. Aquí no se inicia un simulacro: puedes configurar cómo recibir avisos, consultar el historial y atender alertas técnicas de tus dispositivos.',
    notificationTab: 'Notificaciones',
    configureNotifications: 'Configura avisos y consulta sus envíos',
    auditTab: 'Auditoría',
    auditTabDescription: 'Revisa quién hizo cada cambio',
    reportsTab: 'Reportes',
    reportsTabDescription: 'Consulta el historial del sistema',
    maintenanceTab: 'Mantenimiento',
    maintenanceTabDescription: 'Atiende dispositivos con problemas',
    operationsModules: 'Módulos operativos',
    notificationPreferences: 'Preferencias de aviso',
    mobilePushNotifications: 'Notificaciones push del móvil',
    registerMobilePushToken: 'Registra el token que entrega tu aplicación móvil para recibir avisos push. Después de registrarlo, conserva el ID devuelto si necesitas desactivarlo.',
    mobileDeviceToken: 'Token del dispositivo móvil',
    pastePushToken: 'Pega aquí el token push',
    registerToken: 'Registrar token',
    registeredTokenId: 'ID del token registrado',
    deactivate: 'Desactivar',
    notificationHistory: 'Historial de notificaciones',
    filterNotificationHistory: 'Filtra envíos, reintentos y simulaciones.',
    channel: 'Canal',
    status: 'Estado',
    sent: 'Enviada',
    failed: 'Fallida',
    retried: 'Reintentada',
    simulation: 'Simulación',
    apply: 'Aplicar',
    systemAudit: 'Auditoría del sistema',
    auditDescription: 'Consulta qué usuario o proceso realizó una acción y cuándo ocurrió.',
    userId: 'ID de usuario',
    action: 'Acción',
    optionalAction: 'Acción (opcional)',
    entityType: 'Tipo de entidad',
    from: 'Desde',
    until: 'Hasta',
    filter: 'Filtrar',
    totalEvents: 'Total de eventos',
    operationalReports: 'Reportes operativos',
    reportsDescription: 'Historial filtrable de sismos, simulacros, dispositivos y falsas alarmas.',
    earthquakes: 'Sismos',
    drills: 'Simulacros',
    falseAlarms: 'Falsas alarmas',
    maintenanceAlerts: 'Alertas de mantenimiento',
    maintenanceDescription: 'Atiende batería baja y dispositivos desconectados.',
    open: 'Abierta',
    acknowledged: 'Reconocida',
    resolved: 'Resuelta',
    lowBattery: 'Batería baja',
    disconnected: 'Desconectado',
    loadingAlerts: 'Cargando alertas...',
    noAlertsForFilters: 'No hay alertas con estos filtros.',
    maintenance: 'Mantenimiento',
    acknowledge: 'Reconocer',
    resolutionNote: 'Nota de resolución',
    resolve: 'Resolver',
    loadingData: 'Cargando datos...',
    noRecordsForFilters: 'No hay registros para estos filtros.',
    noDate: 'Sin fecha',
    preferencesUpdated: 'Preferencias actualizadas.',
    preferencesUpdateError: 'No se pudieron actualizar las preferencias.',
    pushTokenRegistered: 'Token push registrado.',
    pushTokenRegisterError: 'No se pudo registrar el token push.',
    pushTokenDeactivated: 'Token push desactivado.',
    pushTokenDeactivateError: 'No se pudo desactivar el token push.',
    alertAcknowledged: 'Alerta reconocida.',
    alertAcknowledgeError: 'No se pudo reconocer la alerta.',
    alertResolved: 'Alerta resuelta.',
    alertResolveError: 'No se pudo resolver la alerta.',
    bulkAlarms: 'Alarmas masivas',
    deviceOffline: 'Dispositivo desconectado',
    activeDevices: 'Dispositivos activos',
    message: 'Mensaje',
    createdAt: 'Fecha de creación',
    deviceId: 'ID de dispositivo',
    deviceRegistered: 'Dispositivo «{name}» agregado correctamente.',
    deviceRegistrationError: 'No se pudo registrar el dispositivo. Verifica los datos e inténtalo nuevamente.',
    emergencyDeviceTest: 'Probar alarma física',
    emergencyDeviceTestConfirm: '¿Enviar una prueba de alarma al dispositivo?',
    emergencyDeviceTestWarning: 'Al confirmar, se enviará una orden al dispositivo y su alarma física sonará durante 5 segundos. Asegúrate de que sea seguro antes de continuar.',
    emergencyDeviceTestSubmitting: 'Enviando solicitud...',
    emergencyDeviceTestConfirmAction: 'Enviar prueba',
    emergencyDeviceTestPending: 'Prueba solicitada',
    emergencyDeviceTestRequested: 'Solicitud enviada. El dispositivo activará su alarma durante {seconds} segundos al recibirla.',
    emergencyDeviceTestError: 'No se pudo solicitar la prueba de emergencia.',
    userName: 'Usuario',
    entityId: 'ID de entidad',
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
    statusNormal: 'Normal',
    systemStatus: 'Estado del sistema',
    connectivity: 'Conectividad',
    devicesOnline: 'Dispositivos en línea',
    minimumBattery: 'Batería mínima',
    activeAlerts: 'Alertas activas',
    lastConnection: 'Última conexión',
    deviceAlerts: 'Dispositivos en alerta',
    dashboardDataLoading: 'Cargando datos...',
    dashboardDataUnavailable: 'No disponible',
    systemNeedsAttention: 'Requiere atención',
    noTelemetryData: 'Sin datos',
    onlineDeviceCount: '{online} de {total} dispositivos en línea',
    monitoredZonesCount: '{count} zonas monitoreadas',
    activeLightsCount: '{count} luces activas',
    layoutReady: 'Layout configurado',
    layoutNotConfigured: 'Layout no configurado',
    locks: 'Cerraduras',
    lights: 'Luces',
    accelerometer: 'Acelerómetro',
    monitoring: 'Monitoreando',
    connected: 'Conectado',
    home: 'Casa',
    digitalTwinHome: 'Gemelo digital del hogar',
    playEvacuation: 'Reproducir evacuación',
    iotServices: 'Servicios IoT',
    onlineStatus: 'En línea',
    emergencies: 'Emergencias',
    recentSeismicEvents: 'Eventos sísmicos recientes',
    viewAlert: 'Ver alerta',
    simulateSeismicReading: 'Simular lectura sísmica',
    selectLinkedDevice: 'Selecciona uno de los dispositivos vinculados a tu cuenta.',
    device: 'Dispositivo',
    loadingDevices: 'Cargando dispositivos...',
    noLinkedDevices: 'No tienes dispositivos vinculados',
    selectDevice: 'Selecciona un dispositivo',
    dateTime: 'Fecha y hora',
    accelerationX: 'Aceleración X (g)',
    accelerationY: 'Aceleración Y (g)',
    accelerationZ: 'Aceleración Z (g)',
    frequencyHz: 'Frecuencia (Hz)',
    batteryPercent: 'Batería (%)',
    sending: 'Enviando...',
    sendReading: 'Enviar lectura',
    activeAlert: 'Alerta activa',
    severity: 'severidad',
    maxAcceleration: 'aceleración máxima',
    smsNotificationsSent: 'notificaciones SMS enviadas.',
    reviewEvacuationRoutes: 'Revisa el estado de las rutas de evacuación.',
    falseAlarmReason: 'Motivo si fue una falsa alarma',
    close: 'Cerrar',
    falseAlarm: 'Falsa alarma',
    eventStatus: 'Estado',
    sms: 'SMS',
    seismicReadingSent: 'Lectura sísmica enviada.',
    seismicReadingSendError: 'No se pudo enviar la lectura sísmica.',
    falseAlarmMarked: 'Evento marcado como falsa alarma.',
    falseAlarmMarkError: 'No se pudo marcar la falsa alarma.',
    stateOfHome: 'Estado del hogar',
    hubBatteries: 'Baterías de QuakExit Hub',
    devicesNeedAttention: 'Hay dispositivos que requieren atención.',
    batteryStatusUnavailable: 'No se pudo consultar el estado de las baterías todavía.',
    emergencySupportNetwork: 'Red de apoyo',
    emergencyContacts: 'Contactos de emergencia',
    emergencyContactsLoadError: 'No se pudieron cargar los contactos de emergencia.',
    maxFiveContacts: 'Se guardan hasta 5 contactos.',
    internationalPhoneFormat: 'El teléfono se envía en formato internacional.',
    loadingContacts: 'Cargando contactos...',
    noEmergencyContacts: 'Todavía no tienes contactos registrados.',
    name: 'Nombre',
    relationshipOptional: 'Relación (opcional)',
    receiveSmsNotifications: 'Recibir notificaciones por SMS',
    saving: 'Guardando...',
    addContact: 'Añadir contacto',
    saveContactError: 'No se pudo guardar el contacto.',
    invalidEmergencyContact: 'Ingresa nombre y un teléfono válido de entre 8 y 15 dígitos.',
    latestEarthquake: 'Último sismo',
    recordedMagnitude: 'Magnitud registrada',
    epicenter: 'Epicentro',
    depth: 'Profundidad',
    occurred: 'Ocurrió',
    now: 'Ahora',
    minutesAgo: 'Hace {count} min',
    hoursAgo: 'Hace {count} h',
    earthquakesLoading: 'Cargando sismos',
    earthquakesRealtime: 'Sismos en tiempo real',
    earthquakesLoadError: 'No pudimos cargar los sismos',
    checkConnectionRetry: 'Verifica tu conexión e inténtalo nuevamente.',
    noRecentEarthquakes: 'Sin sismos recientes',
    noReportedEventsPeru: 'No hay eventos reportados para Perú en este momento.',
    nationalMonitoring: 'Monitoreo nacional',
    cachedData: 'Datos en caché',
    refreshInterval: 'Actualiza cada 60 s',
    refreshEarthquakes: 'Actualizar sismos',
    magnitudeInPeru: 'Magnitud en Perú',
    chartType: 'Tipo de gráfico',
    barChart: 'Gráfico de barras',
    lineChart: 'Gráfico de líneas',
    magnitude: 'Magnitud',
    homeTwinImage: 'Casa',
    monitoredZones: '8 zonas monitoreadas',
    evacuationReady: 'Evacuación preparada',
    activeLights: '2 luces activas',
    safeOperation: 'Operación segura',
    evacuationDrill: 'Simulacro de evacuación',
    testEvacuationDevices: 'Prueba puertas, luces y rutas de evacuación de tu vivienda.',
    homeConfiguration: 'Configuración del hogar',
    levelsAndDevices: 'Niveles y dispositivos',
    evacuation: 'Evacuación',
    itemName: 'Nombre del elemento',
    removeItem: 'Eliminar {name}',
    unlocked: 'Desbloqueada',
    type: 'Tipo',
    space: 'Espacio',
    door: 'Puerta',
    deviceIds: 'IDs de dispositivos',
    addItem: 'Añadir elemento',
    addLevel: 'Añadir nivel',
    floor: 'Piso',
    systemAdminLayoutDescription: 'Organiza los pisos y ambientes de tu propiedad. Puedes asignar los dispositivos registrados a cada ambiente.',
    systemAdminLayoutLoading: 'Cargando layout actual...',
    systemAdminLayoutLoadError: 'No se pudo cargar el layout actual.',
    systemAdminLayoutSaved: 'Layout guardado',
    systemAdminLayoutSaveError: 'No se pudo guardar el layout.',
    systemAdminSavingLayout: 'Guardando layout...',
    systemAdminFloorName: 'Nombre del piso',
    systemAdminFloorNumber: 'Número de piso',
    systemAdminRemoveFloor: 'Eliminar piso',
    systemAdminAddFloor: 'Añadir piso',
    systemAdminRoomName: 'Nombre del ambiente',
    systemAdminRoomType: 'Tipo de ambiente',
    systemAdminAssignedDevices: 'Dispositivos asignados',
    systemAdminAddRoom: 'Añadir ambiente',
    systemAdminRemoveRoom: 'Eliminar ambiente',
    systemAdminNoDevices: 'No hay dispositivos disponibles para asignar.',
    systemAdminDevicesLoadError: 'No se pudieron cargar los dispositivos.',
    systemAdminDuplicateFloor: 'Cada piso debe tener un número diferente.',
    systemAdminDuplicateDevice: 'Cada dispositivo solo se puede asignar a un ambiente.',
    moveLevelUp: 'Subir nivel',
    moveLevelDown: 'Bajar nivel',
    deleteFloor: 'Eliminar piso',
    deleteFloorConfirm: '¿Eliminar este piso y todos sus elementos?',
    deleteItemConfirm: '¿Eliminar este elemento?',
    homeConfigLoadError: 'No pudimos cargar la configuración del hogar.',
    noLayoutConfigured: 'Todavía no tienes un layout configurado.',
    createHomeStructure: 'Crea la estructura de tu vivienda para poder preparar simulacros.',
    createMyLayout: 'Crear mi layout',
    destination: 'Destino',
    myHome: 'Mi vivienda',
    commonAreas: 'Áreas comunes',
    cancelEditing: 'Cancelar edición',
    save: 'Guardar',
    edit: 'Editar',
    evacuationAlarmActive: 'Alarma de evacuación activa',
    devicesSimulationMode: 'Puertas y dispositivos en modo de simulacro.',
    simulationComplete: 'Simulacro completado',
    simulationFinishedIn30Seconds: 'La simulación terminó después de 30 segundos.',
    devicesResponded: 'dispositivo(s) respondieron correctamente.',
    someDevicesDidNotRespond: 'Algunos dispositivos no respondieron.',
    simulationInProgress: 'Simulacro en curso',
    startSimulation: 'Iniciar simulacro',
    startSimulationQuestion: '¿Iniciar simulacro?',
    simulationStartsFor30Seconds: 'Se activará el simulacro en {target} durante 30 segundos.',
    confirmSimulation: 'Confirmar simulacro',
    planEssentialDescription: 'Monitorea tu hogar y controla tus dispositivos esenciales.',
    planPlusDescription: 'Añade reportes, historial y herramientas avanzadas para tu hogar.',
    planBuildingDescription: 'Gestiona edificios, residentes y registros masivos.',
    planEnterpriseDescription: 'Integra múltiples edificios, analítica y soporte prioritario.',
    featureManualSimulations: 'Simulacros de vivienda',
    featureCommonAreaSimulations: 'Simulacros de áreas comunes',
    featurePropertyConfiguration: 'Configuración de vivienda',
    featureDeviceStatus: 'Estado de dispositivos',
    featureDeviceControl: 'Control básico de dispositivos',
    featureBuildingManagement: 'Gestión de edificios',
    featureResidentManagement: 'Gestión de residentes',
    devicesLoadError: 'No se pudieron cargar tus dispositivos.',
    eventActive: 'Activa',
    eventDetected: 'Detectado',
    eventResolved: 'Resuelto',
    eventFalseAlarm: 'Falsa alarma',
    severityCritical: 'Crítica',
    severityHigh: 'Alta',
    severityMedium: 'Media',
    severityLow: 'Baja',
    newSpace: 'Nuevo espacio',
    alarmSoundActive: 'Alarma sonora activa',
    stateOnline: 'En línea',
    stateOffline: 'Desconectado',
    stateOpen: 'Abierto',
    stateClosed: 'Cerrado',
    batteryLabel: 'Batería',
    pushChannel: 'Push',
    whatsappChannel: 'WhatsApp',
    mainNavigation: 'Navegación principal',
    mobileMenu: 'Menú móvil',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    switchToSpanish: 'Cambiar a español',
    switchToEnglish: 'Cambiar a inglés',
    dashboardHeading: 'Panel',
    roleHomeowner: 'Propietario',
    roleB2bAdmin: 'Administrador B2B',
    roleSystemAdmin: 'Administrador del sistema',
    alertDescription: 'Se detectó un evento de severidad {severity} con una aceleración máxima de {acceleration}.',
    deviceStatusAlert: 'Alerta',
    deviceStatusSleeping: 'En reposo',
    lockLocked: 'Bloqueado',
    lockUnlocked: 'Desbloqueado',
    lightOn: 'Encendida',
    lightOff: 'Apagada',
    powerNormal: 'Normal',
    powerDeepSleep: 'Ahorro profundo',
    registrationProgress: 'Progreso del registro',
    noRole: 'Sin rol',
    selectBuildingToViewDashboard: 'Selecciona un edificio para consultar sus métricas.',
    towerFilter: 'Torre',
    allTowers: 'Todas las torres',
    floorFilter: 'Piso o departamento',
    allFloors: 'Todos los pisos',
    departments: 'Departamentos',
    onlinePercentage: 'Dispositivos en línea',
    building: 'Edificio',
    loadingBuildings: 'Cargando edificios...',
    noBuildingsAvailable: 'No hay edificios disponibles',
    buildingsLoadError: 'No se pudieron cargar los edificios.',
    scheduleDrill: 'Programar simulacro',
    scheduledAt: 'Fecha y hora',
    description: 'Descripción',
    schedulingDrill: 'Programando simulacro...',
    scheduledDrills: 'Simulacros programados',
    loadingScheduledDrills: 'Cargando simulacros programados...',
    scheduledDrillsLoadError: 'No se pudieron cargar los simulacros programados.',
    noScheduledDrills: 'No hay simulacros programados para este edificio.',
    drillScheduled: 'El simulacro fue programado.',
    drillScheduleError: 'No se pudo programar el simulacro.',
    selectBuildingAndScheduleDate: 'Selecciona un edificio y una fecha futura para el simulacro.',
    csvImportSuccess: 'Importación completa: {registered} dispositivos registrados, {skipped} omitidos.',
    schedulePending: 'Pendiente',
    scheduleExecuted: 'Ejecutado',
    scheduleCancelled: 'Cancelado',
    analytics: 'Analítica',
    responseMetrics: 'Tiempo de respuesta y cumplimiento',
    responseMetricsLoadError: 'No se pudieron cargar las métricas de respuesta.',
    loadingAnalytics: 'Cargando métricas...',
    averageResponseTime: 'Tiempo promedio de respuesta',
    p95ResponseTime: 'Tiempo de respuesta p95',
    complianceUnderFiveSeconds: 'Respuestas en menos de 5 s',
    responseLatencyChart: 'Gráfico de latencia de respuesta',
    latency: 'Latencia',
    batteryByDevice: 'Nivel de batería por dispositivo',
    batteryMetricsLoadError: 'No se pudieron cargar los niveles de batería.',
    loadingBatteryMetrics: 'Cargando niveles de batería...',
    noBatteryMetrics: 'No hay datos de batería disponibles.',
    batteryChart: 'Gráfico de batería por dispositivo',
    minimumMagnitude: 'Magnitud mínima',
    region: 'Región',
    regionPlaceholder: 'Ej. Perú, Lima',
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
    loadingHomeConfig: 'Loading home configuration',
    securityResident: 'Resident safety',
    smsActive: 'SMS enabled',
    smsInactive: 'SMS disabled',
    phoneCode: 'Phone country code',
    sampleContactName: 'e.g. Maria Perez',
    sampleRelationship: 'e.g. Mother, neighbor',
    statusCritical: 'Critical',
    statusLow: 'Low',
    statusOk: 'OK',
    planEssentialName: 'Cloud Essential',
    planPlusName: 'Cloud Plus',
    planBuildingName: 'Cloud Building',
    planEnterpriseName: 'Cloud Enterprise',
    consult: 'Contact us',
    subscriptionActive: 'Active',
    subscriptionCancelled: 'Cancelled',
    subscriptionExpired: 'Expired',
    subscriptionPending: 'Pending',
    operationsCenter: 'Operations center',
    auditNotificationsReports: 'Audit, notifications and reports',
    operationsIntro: 'This is the QuakExit operations center. Drills are not started here: configure how you receive notifications, review history and address technical device alerts.',
    notificationTab: 'Notifications',
    configureNotifications: 'Configure alerts and review deliveries',
    auditTab: 'Audit',
    auditTabDescription: 'Review who made each change',
    reportsTab: 'Reports',
    reportsTabDescription: 'Review system history',
    maintenanceTab: 'Maintenance',
    maintenanceTabDescription: 'Address devices with issues',
    operationsModules: 'Operations modules',
    notificationPreferences: 'Notification preferences',
    mobilePushNotifications: 'Mobile push notifications',
    registerMobilePushToken: 'Register the token provided by your mobile app to receive push notifications. Keep the returned ID if you need to deactivate it later.',
    mobileDeviceToken: 'Mobile device token',
    pastePushToken: 'Paste the push token here',
    registerToken: 'Register token',
    registeredTokenId: 'Registered token ID',
    deactivate: 'Deactivate',
    notificationHistory: 'Notification history',
    filterNotificationHistory: 'Filter deliveries, retries and simulations.',
    channel: 'Channel',
    status: 'Status',
    sent: 'Sent',
    failed: 'Failed',
    retried: 'Retried',
    simulation: 'Simulation',
    apply: 'Apply',
    systemAudit: 'System audit',
    auditDescription: 'Review which user or process performed an action and when it happened.',
    userId: 'User ID',
    action: 'Action',
    optionalAction: 'Action (optional)',
    entityType: 'Entity type',
    from: 'From',
    until: 'To',
    filter: 'Filter',
    totalEvents: 'Total events',
    operationalReports: 'Operations reports',
    reportsDescription: 'Filterable history of earthquakes, drills, devices and false alarms.',
    earthquakes: 'Earthquakes',
    drills: 'Drills',
    falseAlarms: 'False alarms',
    maintenanceAlerts: 'Maintenance alerts',
    maintenanceDescription: 'Address low batteries and disconnected devices.',
    open: 'Open',
    acknowledged: 'Acknowledged',
    resolved: 'Resolved',
    lowBattery: 'Low battery',
    disconnected: 'Disconnected',
    loadingAlerts: 'Loading alerts...',
    noAlertsForFilters: 'No alerts match these filters.',
    maintenance: 'Maintenance',
    acknowledge: 'Acknowledge',
    resolutionNote: 'Resolution note',
    resolve: 'Resolve',
    loadingData: 'Loading data...',
    noRecordsForFilters: 'No records match these filters.',
    noDate: 'No date',
    preferencesUpdated: 'Preferences updated.',
    preferencesUpdateError: 'Notification preferences could not be updated.',
    pushTokenRegistered: 'Push token registered.',
    pushTokenRegisterError: 'The push token could not be registered.',
    pushTokenDeactivated: 'Push token deactivated.',
    pushTokenDeactivateError: 'The push token could not be deactivated.',
    alertAcknowledged: 'Alert acknowledged.',
    alertAcknowledgeError: 'The alert could not be acknowledged.',
    alertResolved: 'Alert resolved.',
    alertResolveError: 'The alert could not be resolved.',
    bulkAlarms: 'Bulk alarms',
    deviceOffline: 'Device offline',
    activeDevices: 'Active devices',
    message: 'Message',
    createdAt: 'Created at',
    deviceId: 'Device ID',
    deviceRegistered: 'Device “{name}” added successfully.',
    deviceRegistrationError: 'The device could not be registered. Check the details and try again.',
    emergencyDeviceTest: 'Test physical alarm',
    emergencyDeviceTestConfirm: 'Send an alarm test to this device?',
    emergencyDeviceTestWarning: 'This will send a command to the device and sound its physical alarm for 5 seconds. Make sure it is safe before continuing.',
    emergencyDeviceTestSubmitting: 'Sending request...',
    emergencyDeviceTestConfirmAction: 'Send test',
    emergencyDeviceTestPending: 'Test requested',
    emergencyDeviceTestRequested: 'Request sent. The device will sound its alarm for {seconds} seconds when it receives it.',
    emergencyDeviceTestError: 'The emergency test could not be requested.',
    userName: 'User',
    entityId: 'Entity ID',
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
    statusNormal: 'Normal',
    systemStatus: 'System status',
    connectivity: 'Connectivity',
    devicesOnline: 'Devices online',
    minimumBattery: 'Minimum battery',
    activeAlerts: 'Active alerts',
    lastConnection: 'Last connection',
    deviceAlerts: 'Devices in alert',
    dashboardDataLoading: 'Loading data...',
    dashboardDataUnavailable: 'Unavailable',
    systemNeedsAttention: 'Needs attention',
    noTelemetryData: 'No data',
    onlineDeviceCount: '{online} of {total} devices online',
    monitoredZonesCount: '{count} monitored zones',
    activeLightsCount: '{count} active lights',
    layoutReady: 'Layout configured',
    layoutNotConfigured: 'Layout not configured',
    locks: 'Locks',
    lights: 'Lights',
    accelerometer: 'Accelerometer',
    monitoring: 'Monitoring',
    connected: 'Connected',
    home: 'Home',
    digitalTwinHome: 'Digital twin of the home',
    playEvacuation: 'Play evacuation',
    iotServices: 'IoT services',
    onlineStatus: 'Online',
    emergencies: 'Emergencies',
    recentSeismicEvents: 'Recent seismic events',
    viewAlert: 'View alert',
    simulateSeismicReading: 'Simulate seismic reading',
    selectLinkedDevice: 'Select one of the devices linked to your account.',
    device: 'Device',
    loadingDevices: 'Loading devices...',
    noLinkedDevices: 'You have no linked devices',
    selectDevice: 'Select a device',
    dateTime: 'Date and time',
    accelerationX: 'Acceleration X (g)',
    accelerationY: 'Acceleration Y (g)',
    accelerationZ: 'Acceleration Z (g)',
    frequencyHz: 'Frequency (Hz)',
    batteryPercent: 'Battery (%)',
    sending: 'Sending...',
    sendReading: 'Send reading',
    activeAlert: 'Active alert',
    severity: 'severity',
    maxAcceleration: 'maximum acceleration',
    smsNotificationsSent: 'SMS notifications were sent.',
    reviewEvacuationRoutes: 'Check the evacuation routes status.',
    falseAlarmReason: 'Reason if this was a false alarm',
    close: 'Close',
    falseAlarm: 'False alarm',
    eventStatus: 'Status',
    sms: 'SMS',
    seismicReadingSent: 'Seismic reading sent.',
    seismicReadingSendError: 'The seismic reading could not be sent.',
    falseAlarmMarked: 'Event marked as a false alarm.',
    falseAlarmMarkError: 'The false alarm could not be marked.',
    stateOfHome: 'Home status',
    hubBatteries: 'QuakExit Hub batteries',
    devicesNeedAttention: 'Some devices need attention.',
    batteryStatusUnavailable: 'Battery status is not available yet.',
    emergencySupportNetwork: 'Support network',
    emergencyContacts: 'Emergency contacts',
    emergencyContactsLoadError: 'Emergency contacts could not be loaded.',
    maxFiveContacts: 'Up to 5 contacts can be saved.',
    internationalPhoneFormat: 'Phone numbers are sent in international format.',
    loadingContacts: 'Loading contacts...',
    noEmergencyContacts: 'You do not have any registered contacts yet.',
    name: 'Name',
    relationshipOptional: 'Relationship (optional)',
    receiveSmsNotifications: 'Receive SMS notifications',
    saving: 'Saving...',
    addContact: 'Add contact',
    saveContactError: 'The contact could not be saved.',
    invalidEmergencyContact: 'Enter a name and a valid phone number between 8 and 15 digits.',
    latestEarthquake: 'Latest earthquake',
    recordedMagnitude: 'Recorded magnitude',
    epicenter: 'Epicenter',
    depth: 'Depth',
    occurred: 'Occurred',
    now: 'Now',
    minutesAgo: '{count} min ago',
    hoursAgo: '{count} hr ago',
    earthquakesLoading: 'Loading earthquakes',
    earthquakesRealtime: 'Real-time earthquakes',
    earthquakesLoadError: 'We could not load earthquakes',
    checkConnectionRetry: 'Check your connection and try again.',
    noRecentEarthquakes: 'No recent earthquakes',
    noReportedEventsPeru: 'There are no reported events for Peru right now.',
    nationalMonitoring: 'National monitoring',
    cachedData: 'Cached data',
    refreshInterval: 'Refreshes every 60 s',
    refreshEarthquakes: 'Refresh earthquakes',
    magnitudeInPeru: 'Magnitude in Peru',
    chartType: 'Chart type',
    barChart: 'Bar chart',
    lineChart: 'Line chart',
    magnitude: 'Magnitude',
    homeTwinImage: 'Home',
    monitoredZones: '8 zones monitored',
    evacuationReady: 'Evacuation ready',
    activeLights: '2 active lights',
    safeOperation: 'Safe operation',
    evacuationDrill: 'Evacuation drill',
    testEvacuationDevices: 'Test doors, lights and evacuation routes in your home.',
    homeConfiguration: 'Home configuration',
    levelsAndDevices: 'Levels and devices',
    evacuation: 'Evacuation',
    itemName: 'Item name',
    removeItem: 'Remove {name}',
    unlocked: 'Unlocked',
    type: 'Type',
    space: 'Space',
    door: 'Door',
    deviceIds: 'Device IDs',
    addItem: 'Add item',
    addLevel: 'Add level',
    floor: 'Floor',
    systemAdminLayoutDescription: 'Organize your property floors and rooms. You can assign registered devices to each room.',
    systemAdminLayoutLoading: 'Loading current layout...',
    systemAdminLayoutLoadError: 'Could not load the current layout.',
    systemAdminLayoutSaved: 'Layout saved',
    systemAdminLayoutSaveError: 'Could not save the layout.',
    systemAdminSavingLayout: 'Saving layout...',
    systemAdminFloorName: 'Floor name',
    systemAdminFloorNumber: 'Floor number',
    systemAdminRemoveFloor: 'Remove floor',
    systemAdminAddFloor: 'Add floor',
    systemAdminRoomName: 'Room name',
    systemAdminRoomType: 'Room type',
    systemAdminAssignedDevices: 'Assigned devices',
    systemAdminAddRoom: 'Add room',
    systemAdminRemoveRoom: 'Remove room',
    systemAdminNoDevices: 'There are no devices available to assign.',
    systemAdminDevicesLoadError: 'Could not load devices.',
    systemAdminDuplicateFloor: 'Each floor must have a different number.',
    systemAdminDuplicateDevice: 'Each device can only be assigned to one room.',
    moveLevelUp: 'Move level up',
    moveLevelDown: 'Move level down',
    deleteFloor: 'Delete floor',
    deleteFloorConfirm: 'Delete this floor and all its items?',
    deleteItemConfirm: 'Delete this item?',
    homeConfigLoadError: 'We could not load your home configuration.',
    noLayoutConfigured: 'You do not have a layout configured yet.',
    createHomeStructure: 'Create your home layout to prepare evacuation drills.',
    createMyLayout: 'Create my layout',
    destination: 'Destination',
    myHome: 'My home',
    commonAreas: 'Common areas',
    cancelEditing: 'Cancel editing',
    save: 'Save',
    edit: 'Edit',
    evacuationAlarmActive: 'Evacuation alarm active',
    devicesSimulationMode: 'Doors and devices are in drill mode.',
    simulationComplete: 'Drill completed',
    simulationFinishedIn30Seconds: 'The simulation ended after 30 seconds.',
    devicesResponded: 'device(s) responded successfully.',
    someDevicesDidNotRespond: 'Some devices did not respond.',
    simulationInProgress: 'Drill in progress',
    startSimulation: 'Start drill',
    startSimulationQuestion: 'Start evacuation drill?',
    simulationStartsFor30Seconds: 'The drill will run in {target} for 30 seconds.',
    confirmSimulation: 'Confirm drill',
    planEssentialDescription: 'Monitor your home and control your essential devices.',
    planPlusDescription: 'Add reports, history and advanced tools for your home.',
    planBuildingDescription: 'Manage buildings, residents and bulk registrations.',
    planEnterpriseDescription: 'Integrate multiple buildings, analytics and priority support.',
    featureManualSimulations: 'Home evacuation drills',
    featureCommonAreaSimulations: 'Common-area drills',
    featurePropertyConfiguration: 'Home configuration',
    featureDeviceStatus: 'Device status',
    featureDeviceControl: 'Basic device control',
    featureBuildingManagement: 'Building management',
    featureResidentManagement: 'Resident management',
    devicesLoadError: 'Your devices could not be loaded.',
    eventActive: 'Active',
    eventDetected: 'Detected',
    eventResolved: 'Resolved',
    eventFalseAlarm: 'False alarm',
    severityCritical: 'Critical',
    severityHigh: 'High',
    severityMedium: 'Medium',
    severityLow: 'Low',
    newSpace: 'New space',
    alarmSoundActive: 'Audible alarm active',
    stateOnline: 'Online',
    stateOffline: 'Offline',
    stateOpen: 'Open',
    stateClosed: 'Closed',
    batteryLabel: 'Battery',
    pushChannel: 'Push',
    whatsappChannel: 'WhatsApp',
    mainNavigation: 'Main navigation',
    mobileMenu: 'Mobile menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    switchToSpanish: 'Switch to Spanish',
    switchToEnglish: 'Switch to English',
    dashboardHeading: 'Dashboard',
    roleHomeowner: 'Homeowner',
    roleB2bAdmin: 'B2B administrator',
    roleSystemAdmin: 'System administrator',
    alertDescription: 'An event with {severity} severity and maximum acceleration of {acceleration} was detected.',
    deviceStatusAlert: 'Alert',
    deviceStatusSleeping: 'Sleeping',
    lockLocked: 'Locked',
    lockUnlocked: 'Unlocked',
    lightOn: 'On',
    lightOff: 'Off',
    powerNormal: 'Normal',
    powerDeepSleep: 'Deep sleep',
    registrationProgress: 'Registration progress',
    noRole: 'No role',
    selectBuildingToViewDashboard: 'Select a building to view its metrics.',
    towerFilter: 'Tower',
    allTowers: 'All towers',
    floorFilter: 'Floor or unit',
    allFloors: 'All floors',
    departments: 'Units',
    onlinePercentage: 'Devices online',
    building: 'Building',
    loadingBuildings: 'Loading buildings...',
    noBuildingsAvailable: 'No buildings available',
    buildingsLoadError: 'Buildings could not be loaded.',
    scheduleDrill: 'Schedule drill',
    scheduledAt: 'Date and time',
    description: 'Description',
    schedulingDrill: 'Scheduling drill...',
    scheduledDrills: 'Scheduled drills',
    loadingScheduledDrills: 'Loading scheduled drills...',
    scheduledDrillsLoadError: 'Scheduled drills could not be loaded.',
    noScheduledDrills: 'There are no drills scheduled for this building.',
    drillScheduled: 'The drill was scheduled.',
    drillScheduleError: 'The drill could not be scheduled.',
    selectBuildingAndScheduleDate: 'Select a building and a future date for the drill.',
    csvImportSuccess: 'Import complete: {registered} devices registered, {skipped} skipped.',
    schedulePending: 'Pending',
    scheduleExecuted: 'Executed',
    scheduleCancelled: 'Cancelled',
    analytics: 'Analytics',
    responseMetrics: 'Response time and compliance',
    responseMetricsLoadError: 'Response metrics could not be loaded.',
    loadingAnalytics: 'Loading metrics...',
    averageResponseTime: 'Average response time',
    p95ResponseTime: 'P95 response time',
    complianceUnderFiveSeconds: 'Responses under 5 s',
    responseLatencyChart: 'Response latency chart',
    latency: 'Latency',
    batteryByDevice: 'Battery level by device',
    batteryMetricsLoadError: 'Battery levels could not be loaded.',
    loadingBatteryMetrics: 'Loading battery levels...',
    noBatteryMetrics: 'No battery data is available.',
    batteryChart: 'Battery level by device chart',
    minimumMagnitude: 'Minimum magnitude',
    region: 'Region',
    regionPlaceholder: 'e.g. Peru, Lima',
  },
}
