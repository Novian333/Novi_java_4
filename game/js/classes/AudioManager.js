const BEAT_MS = 125;

// An original eight-bar loop. Each number is a MIDI note; zero is a rest.
const LEAD = [
    64, 67, 71, 76, 74, 71, 67, 71,
    64, 67, 71, 79, 76, 74, 71, 67,
    60, 64, 67, 72, 76, 72, 67, 64,
    62, 66, 69, 74, 78, 74, 69, 66,
    64, 67, 71, 76, 83, 79, 76, 71,
    67, 71, 74, 79, 83, 79, 74, 71,
    60, 64, 67, 72, 76, 79, 76, 72,
    59, 63, 66, 71, 75, 78, 75, 0
];

const BASS = [
    40, 40, 36, 38, 40, 43, 36, 35
];

function frequency(note) {
    return 440 * 2 ** ((note - 69) / 12);
}

class AudioManager {
    context = null;
    musicTimer = null;
    musicGain = null;

    async start() {
        if (this.musicGain) {
            return;
        }

        const AudioContext = window.AudioContext || window.webkitAudioContext;
        this.context ??= new AudioContext();

        const gain = this.context.createGain();
        gain.gain.value = 0.25;
        gain.connect(this.context.destination);
        this.musicGain = gain;

        try {
            await this.context.resume();
        } catch (error) {
            if (this.musicGain === gain) {
                this.stop();
                throw error;
            }

            return;
        }

        if (this.musicGain !== gain) {
            return;
        }

        let beat = 0;

        const playBeat = () => {
            const note = LEAD[beat];
            const step = beat % 8;
            const bass = BASS[Math.floor(beat / 8)];

            if (note !== 0) {
                this.tone(frequency(note), 0.105, "square", gain);
            }

            if (step % 2 === 0) {
                const bassNote = step === 4 ? bass + 7 : bass;
                this.tone(frequency(bassNote), 0.19, "triangle", gain);
            }

            if (step === 2 || step === 6) {
                this.tone(92, 0.065, "sine", gain);
            }

            beat = (beat + 1) % LEAD.length;
        };

        playBeat();
        this.musicTimer = setInterval(playBeat, BEAT_MS);
    }

    stop() {
        clearInterval(this.musicTimer);
        this.musicTimer = null;
        this.musicGain?.disconnect();
        this.musicGain = null;
    }

    tone(frequencyHz, duration, type, destination = this.context?.destination) {
        if (this.context?.state !== "running") {
            return;
        }

        const time = this.context.currentTime;
        const oscillator = this.context.createOscillator();
        const envelope = this.context.createGain();

        oscillator.type = type;
        oscillator.frequency.value = frequencyHz;
        envelope.gain.setValueAtTime(0.001, time);
        envelope.gain.exponentialRampToValueAtTime(0.09, time + 0.012);
        envelope.gain.exponentialRampToValueAtTime(0.001, time + duration);
        oscillator.connect(envelope);
        envelope.connect(destination);
        oscillator.start(time);
        oscillator.stop(time + duration);
    }
}
