// MIDI CC state — shared across all sketches
const cc = new Array(128).fill(0);
let midiConnected = false;

function initMIDI() {
  if (!navigator.requestMIDIAccess) {
    document.getElementById('midi-status').textContent = 'WebMIDI not supported';
    return;
  }
  navigator.requestMIDIAccess().then(access => {
    function connectInputs() {
      for (const input of access.inputs.values()) {
        input.onmidimessage = e => {
          if ((e.data[0] & 0xF0) === 0xB0) {
            cc[e.data[1]] = e.data[2];
          }
        };
      }
      midiConnected = access.inputs.size > 0;
      document.getElementById('midi-status').textContent =
        midiConnected ? '' : 'no MIDI device';
    }
    connectInputs();
    access.onstatechange = connectInputs;
  }).catch(err => {
    document.getElementById('midi-status').textContent = 'MIDI error: ' + err;
  });
}
