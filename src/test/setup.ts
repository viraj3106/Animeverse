import '@testing-library/jest-dom';

// Mock Web Audio API for tests
class AudioContextMock {
  createOscillator() {
    return {
      connect: () => {},
      start: () => {},
      stop: () => {},
      frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
      type: 'sine',
    };
  }
  createGain() {
    return {
      connect: () => {},
      gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
    };
  }
  get destination() {
    return {};
  }
  get currentTime() {
    return 0;
  }
}

// Mocking window audio
(window as unknown as { AudioContext: unknown }).AudioContext =
  window.AudioContext || AudioContextMock;
