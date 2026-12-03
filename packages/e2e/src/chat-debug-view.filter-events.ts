import type { Test } from '@lvce-editor/test-with-playwright'

export const name = 'chat-debug-view.filter-events'

// The chat debug view and its event injection command require the full editor fixture.
export const skip = 1

export const test: Test = async ({ Command, expect, Locator }) => {
  // arrange
  await Command.execute('Main.openUri', 'chat-tool://e2e-session-filter')
  const chatTool = Locator('.chatTool')
  await expect(chatTool).toBeVisible()

  const events = [
    {
      sessionId: 'e2e-session-filter',
      timestamp: '2026-03-08T00:00:00.000Z',
      type: 'handle-submit',
      value: 'Alpha message',
    },
    {
      sessionId: 'e2e-session-filter',
      timestamp: '2026-03-08T00:00:01.000Z',
      type: 'handle-response',
      value: 'Beta response',
    },
    {
      sessionId: 'e2e-session-filter',
      target: 'Gamma button',
      timestamp: '2026-03-08T00:00:02.000Z',
      type: 'handle-click',
    },
  ]
  await Command.execute('chatTool.setEvents', events)
  const filterInput = Locator('.InputBox[name="filter"]')

  // act
  await filterInput.type('beta')

  // assert
  const eventNodes = Locator('.chatToolEvent')
  const firstEventNode = eventNodes.nth(0)
  await expect(eventNodes).toHaveCount(1)
  await expect(firstEventNode).toContainText('"value": "Beta response"')
}
