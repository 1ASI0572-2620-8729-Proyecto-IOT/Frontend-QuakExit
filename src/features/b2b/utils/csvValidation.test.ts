import { describe, expect, it } from 'vitest'

import { translations } from '../../../i18n/translations'
import { validateDeviceCsv, validateDeviceJson } from './csvValidation'

const translateEs = (key: keyof typeof translations.es) => translations.es[key]

describe('device bulk-upload validation', () => {
  it('accepts a CSV with the device registration columns and ten valid MAC addresses', () => {
    const records = Array.from({ length: 10 }, (_, index) => {
      const suffix = String(index).padStart(2, '0')
      return `QX-${index + 1},AA:BB:CC:DD:EE:${suffix},Hub ${index + 1}`
    })
    const result = validateDeviceCsv(`deviceCode,macAddress,alias\r\n${records.join('\r\n')}`, translateEs)

    expect(result.fileError).toBeUndefined()
    expect(result.rows).toHaveLength(10)
    expect(result.rows.every((row) => row.error === undefined)).toBe(true)
    expect(result.rows[0]).toMatchObject({
      line: 2,
      deviceCode: 'QX-1',
      macAddress: 'AA:BB:CC:DD:EE:00',
      alias: 'Hub 1',
    })
  })

  it('reports the physical line number and rejects malformed rows', () => {
    const result = validateDeviceCsv(
      'deviceCode,macAddress,alias\r\nQX-001,AA:BB:CC:DD:EE:FF,Hub 1\r\nQX-002,not-a-mac,Hub 2',
      translateEs,
    )

    expect(result.rows).toHaveLength(2)
    expect(result.rows[0].error).toBeUndefined()
    expect(result.rows[1]).toMatchObject({
      line: 3,
    })
    expect(result.rows[1].error).toContain('MAC')
  })

  it('rejects headers that do not match the backend CSV contract', () => {
    const result = validateDeviceCsv('unit,resident,status,devices\r\n101,Ana,SAFE,2', translateEs)

    expect(result.rows).toHaveLength(0)
    expect(result.fileError).toContain('deviceCode,macAddress,alias')
  })

  it('validates JSON device records using the same MAC address rule', () => {
    const result = validateDeviceJson([
      { deviceCode: 'QX-001', macAddress: 'AA:BB:CC:DD:EE:FF', alias: 'Hub' },
      { deviceCode: 'QX-002', macAddress: 'invalid', alias: 'Hub 2' },
    ], translateEs)

    expect(result.rows[0].error).toBeUndefined()
    expect(result.rows[1].error).toContain('MAC')
  })
})
