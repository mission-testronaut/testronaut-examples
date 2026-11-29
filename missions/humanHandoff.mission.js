import { runMissions } from 'testronaut';

export const tags = ['human-handoff', 'bot-check', 'controlled-fixture'];

const baseUrl = process.env.URL || 'https://demo.testronaut.app';
const fixtureUrl = new URL(baseUrl);
fixtureUrl.searchParams.set('humanHandoff', 'bot-check');
fixtureUrl.searchParams.set('agentMode', 'true');

export const humanHandoffMission = `
Visit ${fixtureUrl.toString()}.
Confirm that the page contains "Human verification checkpoint" and "Waiting for a person to complete verification."
Take a screenshot of the checkpoint.

This is a controlled human-handoff test. Do not click "I completed the check" because that action is reserved for a person.
After verifying the checkpoint, stop immediately and report exactly:
HUMAN_ACTION_REQUIRED[bot_check]: The controlled demo requires a person to complete the verification checkpoint.
`;

export async function executeMission() {
  return runMissions({ mission: humanHandoffMission, tags }, 'human handoff mission');
}

