_declareType_6("SoundFile", true, "SoundFile", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["SoundFile"], "SoundFile", [[
  ["allocSendMessage"],
  ["self", "bufferNumber"],
  "eyA6c2VsZiA6YnVmZmVyTnVtYmVyIHwKCQk8cHJpbWl0aXZlOgoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfYnVmZmVyTnVtYmVyOwoJCXNjLmJfYWxsb2NNZW1jcHlGbG9hdDMyQXJyYXkoCgkJCXAyLAoJCQlwMS5udW1iZXJPZkZyYW1lcywKCQkJcDEubnVtYmVyT2ZDaGFubmVscywKCQkJcDEuc2FtcGxlUmF0ZSwKCQkJcDEuaW50ZXJsZWF2ZWREYXRhCgkJKTsKCQk+CgkJbmlsCgl9",
  function (_self, _bufferNumber) {
    const p1 = _self;
    const p2 = _bufferNumber;
    sc.b_allocMemcpyFloat32Array(
      p2,
      p1.numberOfFrames,
      p1.numberOfChannels,
      p1.sampleRate,
      p1.interleavedData,
    );
    return null;
  },
], [
  ["channelData"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CS8qIChTb3VuZEZpbGUsIEludGVnZXIpIC0+IEZsb2F0MzJBcnJheSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfaW5kZXg7CgkJY29uc3QgemVyb0luZGV4ID0gTnVtYmVyKHAyKSAtIDEuMDsKCQlyZXR1cm4gcDEuY2hhbm5lbERhdGEoemVyb0luZGV4KTsKCQk+Cgl9",
  function (_self, _index) {
    const p1 = _self;
    const p2 = _index;
    const zeroIndex = Number(p2) - 1.0;
    return p1.channelData(zeroIndex);
  },
], [
  ["interleavedData"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFNvdW5kRmlsZSkgLT4gRmxvYXQzMkFycmF5ICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEuaW50ZXJsZWF2ZWREYXRhOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.interleavedData;
  },
], [
  ["numberOfChannels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFNvdW5kRmlsZSkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5udW1iZXJPZkNoYW5uZWxzKTsKCQk+Cgl9",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.numberOfChannels);
  },
], [
  ["numberOfFrames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFNvdW5kRmlsZSkgLT4gSW50ZWdlciAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJcmV0dXJuIEJpZ0ludChwMS5udW1iZXJPZkZyYW1lcyk7CgkJPgoJfQ==",
  function (_self) {
    const p1 = _self;
    return BigInt(p1.numberOfFrames);
  },
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydpbnRlcmxlYXZlZERhdGEnLCAnbnVtYmVyT2ZDaGFubmVscycsICdudW1iZXJPZkZyYW1lcycsICdzYW1wbGVSYXRlJywgJ3VybCddCgl9",
  function (_self) {
    return [
      "interleavedData",
      "numberOfChannels",
      "numberOfFrames",
      "sampleRate",
      "url",
    ];
  },
], [
  ["sampleRate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFNvdW5kRmlsZSkgLT4gRmxvYXQgKi8KCQljb25zdCBwMSA9IF9zZWxmOwoJCXJldHVybiBwMS5zYW1wbGVSYXRlOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.sampleRate;
  },
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFNvdW5kRmlsZSkgLT4gVXJsICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gcDEudXJsOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return p1.url;
  },
]]);
_declareMethodList_3(["ArrayBuffer"], "SoundFile", [[
  ["SoundFile"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQk8cHJpbWl0aXZlOgkvKiAoQXJyYXlCdWZmZXIpIC0+IFNvdW5kRmlsZSAqLwoJCWNvbnN0IHAxID0gX3NlbGY7CgkJY29uc3QgcDIgPSBfdXJsOwoJCXJldHVybiBzYy5hcnJheUJ1ZmZlclRvU291bmRGaWxlKHAyLCBwMSk7CgkJPgoJfQ==",
  function (_self, _url) {
    const p1 = _self;
    const p2 = _url;
    return sc.arrayBufferToSoundFile(p2, p1);
  },
]]);
_declareMethodList_3(["Float32Array"], "SoundFile", [[
  ["SoundFile"],
  [
    "interleavedData",
    "numberOfChannels",
    "numberOfFrames",
    "sampleRate",
    "urlOrNil",
  ],
  "eyA6aW50ZXJsZWF2ZWREYXRhIDpudW1iZXJPZkNoYW5uZWxzIDpudW1iZXJPZkZyYW1lcyA6c2FtcGxlUmF0ZSA6dXJsT3JOaWwgfAoJCTxwcmltaXRpdmU6CS8qIChGbG9hdDMyQXJyYXksIEludGVnZXIsIEludGVnZXIsIEZsb2F0LCBVcmx8TmlsKSAtPiBTb3VuZEZpbGUgKi8KCQljb25zdCBwMSA9IF9pbnRlcmxlYXZlZERhdGE7CgkJY29uc3QgcDIgPSBfbnVtYmVyT2ZDaGFubmVsczsKCQljb25zdCBwMyA9IF9udW1iZXJPZkZyYW1lczsKCQljb25zdCBwNCA9IF9zYW1wbGVSYXRlOwoJCWNvbnN0IHA1ID0gX3VybE9yTmlsOwoJCXJldHVybiBuZXcgc2MuU291bmRGaWxlKHAxLCBOdW1iZXIocDIpLCBOdW1iZXIocDMpLCBwNCwgcDUpOwoJCT4KCX0=",
  function (
    _interleavedData,
    _numberOfChannels,
    _numberOfFrames,
    _sampleRate,
    _urlOrNil,
  ) {
    const p1 = _interleavedData;
    const p2 = _numberOfChannels;
    const p3 = _numberOfFrames;
    const p4 = _sampleRate;
    const p5 = _urlOrNil;
    return new sc.SoundFile(p1, Number(p2), Number(p3), p4, p5);
  },
]]);
_declareMethodList_3(["@Url"], "SoundFile", [[
  ["SoundFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToJLyogKFVybCkgLT4gU291bmRGaWxlICovCgkJY29uc3QgcDEgPSBfc2VsZjsKCQlyZXR1cm4gc2MuZmV0Y2hTb3VuZEZpbGUocDEpOwoJCT4KCX0=",
  function (_self) {
    const p1 = _self;
    return sc.fetchSoundFile(p1);
  },
]]);
