/**
 * The pet's voice: a childlike speech-synthesis line. Browsers only allow
 * speech after a user gesture — the pet click is exactly that, so the first
 * click already speaks. The pitch is raised well above adult range to read as
 * a kid's voice, and the line is short so no long-utterance bug can hit.
 * Failures are silent: voice availability must never break the click
 * reaction.
 *
 * @module @deepseek-ai/dsh-client-ui-pet/speak
 */

/** One "我正在工作呢" in a childlike voice. */
export function sayWorking(): void {
  try {
    const synth = window.speechSynthesis
    if (synth == null) return
    const u = new SpeechSynthesisUtterance('我正在工作呢')
    u.lang = 'zh-CN'
    u.pitch = 1.7
    u.rate = 1.1
    u.volume = 0.9
    const zh = window.speechSynthesis.getVoices()
      .find((v) => v.lang.toLowerCase().startsWith('zh'))
    if (zh != null) u.voice = zh
    synth.cancel()
    synth.speak(u)
  } catch {
    // No speech synthesis / no Chinese voice: stay silent, keep reacting.
  }
}
