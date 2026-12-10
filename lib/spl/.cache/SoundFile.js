_declareType_6("SoundFile", true, "SoundFile", ["@Object", "@Equal"], [], null);
_declareMethodList_3(["SoundFile"], "SoundFile", [[
  ["allocSendMessage"],
  ["self", "bufferNumber"],
  "eyA6c2VsZiA6YnVmZmVyTnVtYmVyIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5iX2FsbG9jTWVtY3B5RmxvYXQzMkFycmF5KAoJCQlfYnVmZmVyTnVtYmVyLAoJCQlfc2VsZi5udW1iZXJPZkZyYW1lcywKCQkJX3NlbGYubnVtYmVyT2ZDaGFubmVscywKCQkJX3NlbGYuc2FtcGxlUmF0ZSwKCQkJX3NlbGYuaW50ZXJsZWF2ZWREYXRhCgkJKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _bufferNumber) {
    /* Primitive */
    return sc.b_allocMemcpyFloat32Array(
      _bufferNumber,
      _self.numberOfFrames,
      _self.numberOfChannels,
      _self.sampleRate,
      _self.interleavedData,
    );
  }, ["self", "bufferNumber"]),
], [
  ["channelData"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCTxwcmltaXRpdmU6CgkJY29uc3QgemVyb0luZGV4ID0gc2wudG9GbG9hdChfaW5kZXgpIC0gMTsKCQlyZXR1cm4gX3NlbGYuY2hhbm5lbERhdGEoemVyb0luZGV4KTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _index) {
    /* Primitive */
    const zeroIndex = sl.toFloat(_index) - 1;
    return _self.channelData(zeroIndex);
  }, ["self", "index"]),
], [
  ["interleavedData"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaW50ZXJsZWF2ZWREYXRhOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.interleavedData;
  }, ["self"]),
], [
  ["numberOfChannels"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubnVtYmVyT2ZDaGFubmVsczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numberOfChannels;
  }, ["self"]),
], [
  ["numberOfFrames"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYubnVtYmVyT2ZGcmFtZXM7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.numberOfFrames;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydpbnRlcmxlYXZlZERhdGEnLCAnbnVtYmVyT2ZDaGFubmVscycsICdudW1iZXJPZkZyYW1lcycsICdzYW1wbGVSYXRlJywgJ3VybCddCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      "interleavedData",
      "numberOfChannels",
      "numberOfFrames",
      "sampleRate",
      "url",
    ];
  }, ["self"]),
], [
  ["sampleRate"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc2FtcGxlUmF0ZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.sampleRate;
  }, ["self"]),
], [
  ["url"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXJsOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.url;
  }, ["self"]),
]]);
_declareMethodList_3(["ArrayBuffer"], "SoundFile", [[
  ["SoundFile"],
  ["self", "url"],
  "eyA6c2VsZiA6dXJsIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5hcnJheUJ1ZmZlclRvU291bmRGaWxlKF91cmwsIF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _url) {
    /* Primitive */
    return sc.arrayBufferToSoundFile(_url, _self);
  }, ["self", "url"]),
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
  "eyA6aW50ZXJsZWF2ZWREYXRhIDpudW1iZXJPZkNoYW5uZWxzIDpudW1iZXJPZkZyYW1lcyA6c2FtcGxlUmF0ZSA6dXJsT3JOaWwgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIG5ldyBzYy5Tb3VuZEZpbGUoCgkJCV91cmxPck5pbCwKCQkJX251bWJlck9mQ2hhbm5lbHMsCgkJCV9udW1iZXJPZkZyYW1lcywKCQkJX3NhbXBsZVJhdGUsCgkJCV9pbnRlcmxlYXZlZERhdGEKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(
    function (
      _interleavedData,
      _numberOfChannels,
      _numberOfFrames,
      _sampleRate,
      _urlOrNil,
    ) {
      /* Primitive */
      return new sc.SoundFile(
        _urlOrNil,
        _numberOfChannels,
        _numberOfFrames,
        _sampleRate,
        _interleavedData,
      );
    },
    [
      "interleavedData",
      "numberOfChannels",
      "numberOfFrames",
      "sampleRate",
      "urlOrNil",
    ],
  ),
]]);
_declareMethodList_3(["@Url"], "SoundFile", [[
  ["SoundFile"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MuZmV0Y2hTb3VuZEZpbGUoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.fetchSoundFile(_self);
  }, ["self"]),
]]);
