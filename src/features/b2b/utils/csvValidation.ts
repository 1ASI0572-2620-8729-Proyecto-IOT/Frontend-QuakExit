import type { DeviceBindingRequest } from '../../../types/device'
import type { TranslationDictionary } from '../../../i18n/translations'
import type { BulkRow } from '../types'

const requiredCsvHeaders = ['devicecode', 'macaddress', 'alias']
const macAddressPattern = /^([0-9a-f]{2}:){5}[0-9a-f]{2}$/i
type Translate = (key: keyof TranslationDictionary) => string

export type CsvValidationResult = {
  rows: BulkRow[]
  fileError?: string
}

const validateDevice = (
  item: Partial<DeviceBindingRequest>,
  line: number,
  id: string,
  t: Translate,
): BulkRow => {
  const deviceCode = typeof item.deviceCode === 'string' ? item.deviceCode.trim() : ''
  const macAddress = typeof item.macAddress === 'string' ? item.macAddress.trim() : ''
  const alias = typeof item.alias === 'string' ? item.alias.trim() : ''
  const errors = [
    !deviceCode && t('missingDeviceCode'),
    !macAddress && t('missingMacAddress'),
    macAddress && !macAddressPattern.test(macAddress) && t('invalidMacAddress'),
    !alias && t('missingDeviceAlias'),
  ].filter((error): error is string => Boolean(error))

  return { id, line, deviceCode, macAddress, alias, error: errors.join(' ') || undefined }
}

export function validateDeviceCsv(text: string, t: Translate): CsvValidationResult {
  const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/)
  const headerLine = lines.findIndex((line) => line.trim().length > 0)

  if (headerLine === -1) return { rows: [], fileError: t('fileEmpty') }

  const headers = lines[headerLine]
    .split(',')
    .map((header) => header.trim().toLowerCase())

  if (
    headers.length !== requiredCsvHeaders.length ||
    headers.some((header, index) => header !== requiredCsvHeaders[index])
  ) {
    return {
      rows: [],
      fileError: t('csvHeaderError'),
    }
  }

  const rows = lines
    .slice(headerLine + 1)
    .map((line, index) => ({ line: line.trim(), lineNumber: headerLine + index + 2 }))
    .filter(({ line }) => line.length > 0)
    .map(({ line, lineNumber }) => {
      const values = line.split(',')
      const [deviceCode, macAddress, alias] = values
      const item =
        values.length === requiredCsvHeaders.length
          ? { deviceCode, macAddress, alias }
          : {}

      const row = validateDevice(item, lineNumber, `csv-row-${lineNumber}`, t)
      if (values.length !== requiredCsvHeaders.length) {
        row.error = t('csvWrongColumnCount')
      }
      return row
    })

  return rows.length > 0
    ? { rows }
    : { rows: [], fileError: t('noDevicesToRegister') }
}

export function validateDeviceJson(value: unknown, t: Translate): CsvValidationResult {
  if (!Array.isArray(value)) {
    return { rows: [], fileError: t('jsonMustBeDeviceList') }
  }

  if (value.length === 0) {
    return { rows: [], fileError: t('noDevicesToRegister') }
  }

  return {
    rows: value.map((item, index) =>
      validateDevice(
        item && typeof item === 'object' ? (item as Partial<DeviceBindingRequest>) : {},
        index + 1,
        `json-row-${index + 1}`,
        t,
      ),
    ),
  }
}
