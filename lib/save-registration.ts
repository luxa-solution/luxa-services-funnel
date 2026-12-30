import type { Registration } from "./webinar";

/**
 * CONNECT THIS to the place the website's other enquiries are saved
 * (the Luxa workspace). Until then it fails on purpose, so that nobody
 * is told they are registered when their details were not saved.
 */
export async function saveRegistration(_registration: Registration): Promise<void> {
  throw new Error("saveRegistration is not connected yet");
}
