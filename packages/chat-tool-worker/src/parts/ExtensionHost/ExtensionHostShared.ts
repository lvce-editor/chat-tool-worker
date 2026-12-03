import { ExtensionHost } from '@lvce-editor/rpc-registry'
import * as ExtensionHostManagement from '../ExtensionHostManagement/ExtensionHostManagement.ts'

type ExecuteProvidersOptions = {
  readonly combineResults: (results: readonly unknown[]) => unknown
  readonly event: string
  readonly method: string
  readonly noProviderFoundMessage?: string
  readonly noProviderFoundResult: unknown
  readonly params: readonly unknown[]
  readonly assetDir: string
  readonly platform: number
}

export const executeProviders = async ({
  assetDir,
  combineResults,
  event,
  method,
  noProviderFoundMessage = 'No provider found',
  noProviderFoundResult,
  params,
  platform,
}: ExecuteProvidersOptions): Promise<unknown> => {
  await ExtensionHostManagement.activateByEvent(event, assetDir, platform)
  const result = await ExtensionHost.invoke(method, ...params)
  return result
}

type ExecuteProviderOptions = {
  readonly event: string
  readonly method: string
  readonly noProviderFoundMessage: string
  readonly params: readonly unknown[]
  readonly assetDir: string
  readonly platform: number
}

export const executeProvider = async ({
  assetDir,
  event,
  method,
  noProviderFoundMessage,
  params,
  platform,
}: ExecuteProviderOptions): Promise<unknown> => {
  await ExtensionHostManagement.activateByEvent(event, assetDir, platform)
  const result = ExtensionHost.invoke(method, ...params)
  return result
}

type ExecuteOptions = {
  readonly method: string
  readonly params: readonly unknown[]
}

export const execute = async ({ method, params }: ExecuteOptions): Promise<void> => {
  await ExtensionHost.invoke(method, ...params)
}
