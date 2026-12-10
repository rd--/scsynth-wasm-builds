/*  Requires: Ugen  */

_declareMethodList_3(["Void"], "UgenBindings", [[
  ["blockSize"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CbG9ja1NpemUoKTs+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.BlockSize();
  }, []),
], [
  ["brownNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ccm93bk5vaXNlKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.BrownNoise();
  }, []),
], [
  ["clipNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DbGlwTm9pc2UoKTs+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.ClipNoise();
  }, []),
], [
  ["controlDur"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db250cm9sRHVyKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.ControlDur();
  }, []),
], [
  ["controlRate"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db250cm9sUmF0ZSgpOz4KCX0=",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.ControlRate();
  }, []),
], [
  ["greyNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HcmF5Tm9pc2UoKTs+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.GrayNoise();
  }, []),
], [
  ["numOutputBuses"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5OdW1PdXRwdXRCdXNlcygpOz4KCX0=",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.NumOutputBuses();
  }, []),
], [
  ["pinkNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaW5rTm9pc2UoKTs+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.PinkNoise();
  }, []),
], [
  ["radiansPerSample"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SYWRpYW5zUGVyU2FtcGxlKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.RadiansPerSample();
  }, []),
], [
  ["sampleDur"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVEdXIoKTs+Cgl9",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.SampleDur();
  }, []),
], [
  ["sampleRate"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVSYXRlKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.SampleRate();
  }, []),
], [
  ["whiteNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XaGl0ZU5vaXNlKCk7PgoJfQ==",
  sl.annotateFunction(function () {
    /* Primitive */
    return sc.WhiteNoise();
  }, []),
]]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["a2K"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BMksoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.A2K(_in);
  }, ["in"]),
], [
  ["allpassC"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzQyhfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.AllpassC(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["allpassL"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzTChfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.AllpassL(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["allpassN"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzTihfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.AllpassN(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["amplitudeFollower"],
  ["in", "attackTime", "releaseTime"],
  "eyA6aW4gOmF0dGFja1RpbWUgOnJlbGVhc2VUaW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wbGl0dWRlKF9pbiwgX2F0dGFja1RpbWUsIF9yZWxlYXNlVGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _attackTime, _releaseTime) {
    /* Primitive */
    return sc.Amplitude(_in, _attackTime, _releaseTime);
  }, ["in", "attackTime", "releaseTime"]),
], [
  ["apf"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFwZihfaW4sIF9mcmVxLCBfcmFkaXVzKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _radius) {
    /* Primitive */
    return sc.Apf(_in, _freq, _radius);
  }, ["in", "freq", "radius"]),
], [
  ["bAllPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkFsbFBhc3MoX2luLCBfZnJlcSwgX3JxKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.BAllPass(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["bBandPass"],
  ["in", "freq", "bw"],
  "eyA6aW4gOmZyZXEgOmJ3IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkJhbmRQYXNzKF9pbiwgX2ZyZXEsIF9idyk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _bw) {
    /* Primitive */
    return sc.BBandPass(_in, _freq, _bw);
  }, ["in", "freq", "bw"]),
], [
  ["bBandStop"],
  ["in", "freq", "bw"],
  "eyA6aW4gOmZyZXEgOmJ3IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkJhbmRTdG9wKF9pbiwgX2ZyZXEsIF9idyk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _bw) {
    /* Primitive */
    return sc.BBandStop(_in, _freq, _bw);
  }, ["in", "freq", "bw"]),
], [
  ["bHiPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkhpUGFzcyhfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.BHiPass(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["bHiShelf"],
  ["in", "freq", "rs", "db"],
  "eyA6aW4gOmZyZXEgOnJzIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJIaVNoZWxmKF9pbiwgX2ZyZXEsIF9ycywgX2RiKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _rs, _db) {
    /* Primitive */
    return sc.BHiShelf(_in, _freq, _rs, _db);
  }, ["in", "freq", "rs", "db"]),
], [
  ["bLowPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkxvd1Bhc3MoX2luLCBfZnJlcSwgX3JxKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.BLowPass(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["bLowShelf"],
  ["in", "freq", "rs", "db"],
  "eyA6aW4gOmZyZXEgOnJzIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJMb3dTaGVsZihfaW4sIF9mcmVxLCBfcnMsIF9kYik7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _rs, _db) {
    /* Primitive */
    return sc.BLowShelf(_in, _freq, _rs, _db);
  }, ["in", "freq", "rs", "db"]),
], [
  ["bMoog"],
  ["in", "freq", "q", "mode", "saturation"],
  "eyA6aW4gOmZyZXEgOnEgOm1vZGUgOnNhdHVyYXRpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CTW9vZyhfaW4sIF9mcmVxLCBfcSwgX21vZGUsIF9zYXR1cmF0aW9uKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _q, _mode, _saturation) {
    /* Primitive */
    return sc.BMoog(_in, _freq, _q, _mode, _saturation);
  }, ["in", "freq", "q", "mode", "saturation"]),
], [
  ["bPeakEq"],
  ["in", "freq", "rq", "db"],
  "eyA6aW4gOmZyZXEgOnJxIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJQZWFrRXEoX2luLCBfZnJlcSwgX3JxLCBfZGIpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _rq, _db) {
    /* Primitive */
    return sc.BPeakEq(_in, _freq, _rq, _db);
  }, ["in", "freq", "rq", "db"]),
], [
  ["balance2"],
  ["left", "right", "pos", "level"],
  "eyA6bGVmdCA6cmlnaHQgOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CYWxhbmNlMihfbGVmdCwgX3JpZ2h0LCBfcG9zLCBfbGV2ZWwpOz4KCX0=",
  sl.annotateFunction(function (_left, _right, _pos, _level) {
    /* Primitive */
    return sc.Balance2(_left, _right, _pos, _level);
  }, ["left", "right", "pos", "level"]),
], [
  ["bfDecode1"],
  ["w", "x", "y", "z", "azimuth", "elevation", "wComp"],
  "eyA6dyA6eCA6eSA6eiA6YXppbXV0aCA6ZWxldmF0aW9uIDp3Q29tcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJmRGVjb2RlMShfdywgX3gsIF95LCBfeiwgX2F6aW11dGgsIF9lbGV2YXRpb24sIF93Q29tcCk7PgoJfQ==",
  sl.annotateFunction(function (_w, _x, _y, _z, _azimuth, _elevation, _wComp) {
    /* Primitive */
    return sc.BfDecode1(_w, _x, _y, _z, _azimuth, _elevation, _wComp);
  }, ["w", "x", "y", "z", "azimuth", "elevation", "wComp"]),
], [
  ["bfEncode1"],
  ["input", "azimuth", "elevation", "rho", "gain", "wComp"],
  "eyA6aW5wdXQgOmF6aW11dGggOmVsZXZhdGlvbiA6cmhvIDpnYWluIDp3Q29tcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJmRW5jb2RlMShfaW5wdXQsIF9hemltdXRoLCBfZWxldmF0aW9uLCBfcmhvLCBfZ2FpbiwgX3dDb21wKTs+Cgl9",
  sl.annotateFunction(
    function (_input, _azimuth, _elevation, _rho, _gain, _wComp) {
      /* Primitive */
      return sc.BfEncode1(_input, _azimuth, _elevation, _rho, _gain, _wComp);
    },
    ["input", "azimuth", "elevation", "rho", "gain", "wComp"],
  ),
], [
  ["bpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnBmKF9pbiwgX2ZyZXEsIF9ycSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.Bpf(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["bpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CcHoyKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Bpz2(_in);
  }, ["in"]),
], [
  ["brf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnJmKF9pbiwgX2ZyZXEsIF9ycSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.Brf(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["brz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CcnoyKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Brz2(_in);
  }, ["in"]),
], [
  ["combC"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iQyhfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.CombC(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["combL"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iTChfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.CombL(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["combN"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iTihfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime, _decaytime) {
    /* Primitive */
    return sc.CombN(_in, _maxdelaytime, _delaytime, _decaytime);
  }, ["in", "maxdelaytime", "delaytime", "decaytime"]),
], [
  ["compander"],
  [
    "in",
    "control",
    "thresh",
    "slopeBelow",
    "slopeAbove",
    "clampTime",
    "relaxTime",
  ],
  "eyA6aW4gOmNvbnRyb2wgOnRocmVzaCA6c2xvcGVCZWxvdyA6c2xvcGVBYm92ZSA6Y2xhbXBUaW1lIDpyZWxheFRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21wYW5kZXIoX2luLCBfY29udHJvbCwgX3RocmVzaCwgX3Nsb3BlQmVsb3csIF9zbG9wZUFib3ZlLCBfY2xhbXBUaW1lLCBfcmVsYXhUaW1lKTs+Cgl9",
  sl.annotateFunction(
    function (
      _in,
      _control,
      _thresh,
      _slopeBelow,
      _slopeAbove,
      _clampTime,
      _relaxTime,
    ) {
      /* Primitive */
      return sc.Compander(
        _in,
        _control,
        _thresh,
        _slopeBelow,
        _slopeAbove,
        _clampTime,
        _relaxTime,
      );
    },
    [
      "in",
      "control",
      "thresh",
      "slopeBelow",
      "slopeAbove",
      "clampTime",
      "relaxTime",
    ],
  ),
], [
  ["convolution"],
  ["in", "kernel", "framesize"],
  "eyA6aW4gOmtlcm5lbCA6ZnJhbWVzaXplIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ29udm9sdXRpb24oX2luLCBfa2VybmVsLCBfZnJhbWVzaXplKTs+Cgl9",
  sl.annotateFunction(function (_in, _kernel, _framesize) {
    /* Primitive */
    return sc.Convolution(_in, _kernel, _framesize);
  }, ["in", "kernel", "framesize"]),
], [
  ["decay"],
  ["in", "decayTime"],
  "eyA6aW4gOmRlY2F5VGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlY2F5KF9pbiwgX2RlY2F5VGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _decayTime) {
    /* Primitive */
    return sc.Decay(_in, _decayTime);
  }, ["in", "decayTime"]),
], [
  ["decay2"],
  ["in", "attackTime", "decayTime"],
  "eyA6aW4gOmF0dGFja1RpbWUgOmRlY2F5VGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlY2F5MihfaW4sIF9hdHRhY2tUaW1lLCBfZGVjYXlUaW1lKTs+Cgl9",
  sl.annotateFunction(function (_in, _attackTime, _decayTime) {
    /* Primitive */
    return sc.Decay2(_in, _attackTime, _decayTime);
  }, ["in", "attackTime", "decayTime"]),
], [
  ["delay1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWxheTEoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Delay1(_in);
  }, ["in"]),
], [
  ["delay2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWxheTIoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Delay2(_in);
  }, ["in"]),
], [
  ["delayC"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlDKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime) {
    /* Primitive */
    return sc.DelayC(_in, _maxdelaytime, _delaytime);
  }, ["in", "maxdelaytime", "delaytime"]),
], [
  ["delayL"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlMKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime) {
    /* Primitive */
    return sc.DelayL(_in, _maxdelaytime, _delaytime);
  }, ["in", "maxdelaytime", "delaytime"]),
], [
  ["delayMap"],
  ["bufNum", "in", "dynamic", "spec"],
  "eyA6YnVmTnVtIDppbiA6ZHluYW1pYyA6c3BlYyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlbGF5TWFwKF9idWZOdW0sIF9pbiwgX2R5bmFtaWMsIF9zcGVjKTs+Cgl9",
  sl.annotateFunction(function (_bufNum, _in, _dynamic, _spec) {
    /* Primitive */
    return sc.DelayMap(_bufNum, _in, _dynamic, _spec);
  }, ["bufNum", "in", "dynamic", "spec"]),
], [
  ["delayN"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlOKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _maxdelaytime, _delaytime) {
    /* Primitive */
    return sc.DelayN(_in, _maxdelaytime, _delaytime);
  }, ["in", "maxdelaytime", "delaytime"]),
], [
  ["demand"],
  ["trig", "reset", "demandUGens"],
  "eyA6dHJpZyA6cmVzZXQgOmRlbWFuZFVHZW5zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVtYW5kKF90cmlnLCBfcmVzZXQsIF9kZW1hbmRVR2Vucyk7PgoJfQ==",
  sl.annotateFunction(function (_trig, _reset, _demandUGens) {
    /* Primitive */
    return sc.Demand(_trig, _reset, _demandUGens);
  }, ["trig", "reset", "demandUGens"]),
], [
  ["detectSilence"],
  ["in", "amp", "time", "doneAction"],
  "eyA6aW4gOmFtcCA6dGltZSA6ZG9uZUFjdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRldGVjdFNpbGVuY2UoX2luLCBfYW1wLCBfdGltZSwgX2RvbmVBY3Rpb24pOz4KCX0=",
  sl.annotateFunction(function (_in, _amp, _time, _doneAction) {
    /* Primitive */
    return sc.DetectSilence(_in, _amp, _time, _doneAction);
  }, ["in", "amp", "time", "doneAction"]),
], [
  ["formlet"],
  ["in", "freq", "attacktime", "decaytime"],
  "eyA6aW4gOmZyZXEgOmF0dGFja3RpbWUgOmRlY2F5dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZvcm1sZXQoX2luLCBfZnJlcSwgX2F0dGFja3RpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _attacktime, _decaytime) {
    /* Primitive */
    return sc.Formlet(_in, _freq, _attacktime, _decaytime);
  }, ["in", "freq", "attacktime", "decaytime"]),
], [
  ["freeVerb"],
  ["in", "mix", "room", "damp"],
  "eyA6aW4gOm1peCA6cm9vbSA6ZGFtcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZyZWVWZXJiKF9pbiwgX21peCwgX3Jvb20sIF9kYW1wKTs+Cgl9",
  sl.annotateFunction(function (_in, _mix, _room, _damp) {
    /* Primitive */
    return sc.FreeVerb(_in, _mix, _room, _damp);
  }, ["in", "mix", "room", "damp"]),
], [
  ["freeVerb2"],
  ["in", "in2", "mix", "room", "damp"],
  "eyA6aW4gOmluMiA6bWl4IDpyb29tIDpkYW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlZVZlcmIyKF9pbiwgX2luMiwgX21peCwgX3Jvb20sIF9kYW1wKTs+Cgl9",
  sl.annotateFunction(function (_in, _in2, _mix, _room, _damp) {
    /* Primitive */
    return sc.FreeVerb2(_in, _in2, _mix, _room, _damp);
  }, ["in", "in2", "mix", "room", "damp"]),
], [
  ["freqShift"],
  ["in", "freq", "phase"],
  "eyA6aW4gOmZyZXEgOnBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlcVNoaWZ0KF9pbiwgX2ZyZXEsIF9waGFzZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _phase) {
    /* Primitive */
    return sc.FreqShift(_in, _freq, _phase);
  }, ["in", "freq", "phase"]),
], [
  ["gVerb"],
  [
    "in",
    "roomsize",
    "revtime",
    "damping",
    "inputbw",
    "spread",
    "drylevel",
    "earlyreflevel",
    "taillevel",
    "maxroomsize",
  ],
  "eyA6aW4gOnJvb21zaXplIDpyZXZ0aW1lIDpkYW1waW5nIDppbnB1dGJ3IDpzcHJlYWQgOmRyeWxldmVsIDplYXJseXJlZmxldmVsIDp0YWlsbGV2ZWwgOm1heHJvb21zaXplIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR1ZlcmIoX2luLCBfcm9vbXNpemUsIF9yZXZ0aW1lLCBfZGFtcGluZywgX2lucHV0YncsIF9zcHJlYWQsIF9kcnlsZXZlbCwgX2Vhcmx5cmVmbGV2ZWwsIF90YWlsbGV2ZWwsIF9tYXhyb29tc2l6ZSk7PgoJfQ==",
  sl.annotateFunction(
    function (
      _in,
      _roomsize,
      _revtime,
      _damping,
      _inputbw,
      _spread,
      _drylevel,
      _earlyreflevel,
      _taillevel,
      _maxroomsize,
    ) {
      /* Primitive */
      return sc.GVerb(
        _in,
        _roomsize,
        _revtime,
        _damping,
        _inputbw,
        _spread,
        _drylevel,
        _earlyreflevel,
        _taillevel,
        _maxroomsize,
      );
    },
    [
      "in",
      "roomsize",
      "revtime",
      "damping",
      "inputbw",
      "spread",
      "drylevel",
      "earlyreflevel",
      "taillevel",
      "maxroomsize",
    ],
  ),
], [
  ["gate"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HYXRlKF9pbiwgX3RyaWcpOz4KCX0=",
  sl.annotateFunction(function (_in, _trig) {
    /* Primitive */
    return sc.Gate(_in, _trig);
  }, ["in", "trig"]),
], [
  ["hasher"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IYXNoZXIoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Hasher(_in);
  }, ["in"]),
], [
  ["hilbertTransform"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IaWxiZXJ0KF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Hilbert(_in);
  }, ["in"]),
], [
  ["hpf"],
  ["in", "freq"],
  "eyA6aW4gOmZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcGYoX2luLCBfZnJlcSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq) {
    /* Primitive */
    return sc.Hpf(_in, _freq);
  }, ["in", "freq"]),
], [
  ["hpz1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcHoxKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Hpz1(_in);
  }, ["in"]),
], [
  ["hpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcHoyKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Hpz2(_in);
  }, ["in"]),
], [
  ["inRange"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluUmFuZ2UoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lo, _hi) {
    /* Primitive */
    return sc.InRange(_in, _lo, _hi);
  }, ["in", "lo", "hi"]),
], [
  ["integrator"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JbnRlZ3JhdG9yKF9pbiwgX2NvZWYpOz4KCX0=",
  sl.annotateFunction(function (_in, _coef) {
    /* Primitive */
    return sc.Integrator(_in, _coef);
  }, ["in", "coef"]),
], [
  ["k2A"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LMkEoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.K2A(_in);
  }, ["in"]),
], [
  ["klank"],
  ["input", "freqscale", "freqoffset", "decayscale", "specificationsListRef"],
  "eyA6aW5wdXQgOmZyZXFzY2FsZSA6ZnJlcW9mZnNldCA6ZGVjYXlzY2FsZSA6c3BlY2lmaWNhdGlvbnNMaXN0UmVmIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuS2xhbmsoX2lucHV0LCBfZnJlcXNjYWxlLCBfZnJlcW9mZnNldCwgX2RlY2F5c2NhbGUsIF9zcGVjaWZpY2F0aW9uc0xpc3RSZWYpOz4KCX0=",
  sl.annotateFunction(
    function (
      _input,
      _freqscale,
      _freqoffset,
      _decayscale,
      _specificationsListRef,
    ) {
      /* Primitive */
      return sc.Klank(
        _input,
        _freqscale,
        _freqoffset,
        _decayscale,
        _specificationsListRef,
      );
    },
    ["input", "freqscale", "freqoffset", "decayscale", "specificationsListRef"],
  ),
], [
  ["lag"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWcoX2luLCBfbGFnVGltZSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lagTime) {
    /* Primitive */
    return sc.Lag(_in, _lagTime);
  }, ["in", "lagTime"]),
], [
  ["lag2"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWcyKF9pbiwgX2xhZ1RpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _lagTime) {
    /* Primitive */
    return sc.Lag2(_in, _lagTime);
  }, ["in", "lagTime"]),
], [
  ["lag3"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWczKF9pbiwgX2xhZ1RpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _lagTime) {
    /* Primitive */
    return sc.Lag3(_in, _lagTime);
  }, ["in", "lagTime"]),
], [
  ["lag3Ud"],
  ["in", "lagTimeU", "lagTimeD"],
  "eyA6aW4gOmxhZ1RpbWVVIDpsYWdUaW1lRCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxhZzNVZChfaW4sIF9sYWdUaW1lVSwgX2xhZ1RpbWVEKTs+Cgl9",
  sl.annotateFunction(function (_in, _lagTimeU, _lagTimeD) {
    /* Primitive */
    return sc.Lag3Ud(_in, _lagTimeU, _lagTimeD);
  }, ["in", "lagTimeU", "lagTimeD"]),
], [
  ["lagUd"],
  ["in", "lagTimeU", "lagTimeD"],
  "eyA6aW4gOmxhZ1RpbWVVIDpsYWdUaW1lRCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxhZ1VkKF9pbiwgX2xhZ1RpbWVVLCBfbGFnVGltZUQpOz4KCX0=",
  sl.annotateFunction(function (_in, _lagTimeU, _lagTimeD) {
    /* Primitive */
    return sc.LagUd(_in, _lagTimeU, _lagTimeD);
  }, ["in", "lagTimeU", "lagTimeD"]),
], [
  ["latch"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYXRjaChfaW4sIF90cmlnKTs+Cgl9",
  sl.annotateFunction(function (_in, _trig) {
    /* Primitive */
    return sc.Latch(_in, _trig);
  }, ["in", "trig"]),
], [
  ["leakDc"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZWFrRGMoX2luLCBfY29lZik7PgoJfQ==",
  sl.annotateFunction(function (_in, _coef) {
    /* Primitive */
    return sc.LeakDc(_in, _coef);
  }, ["in", "coef"]),
], [
  ["limiter"],
  ["in", "level", "dur"],
  "eyA6aW4gOmxldmVsIDpkdXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW1pdGVyKF9pbiwgX2xldmVsLCBfZHVyKTs+Cgl9",
  sl.annotateFunction(function (_in, _level, _dur) {
    /* Primitive */
    return sc.Limiter(_in, _level, _dur);
  }, ["in", "level", "dur"]),
], [
  ["linPan2"],
  ["in", "pos", "level"],
  "eyA6aW4gOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5QYW4yKF9pbiwgX3BvcywgX2xldmVsKTs+Cgl9",
  sl.annotateFunction(function (_in, _pos, _level) {
    /* Primitive */
    return sc.LinPan2(_in, _pos, _level);
  }, ["in", "pos", "level"]),
], [
  ["linXFade2"],
  ["inA", "inB", "pan"],
  "eyA6aW5BIDppbkIgOnBhbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxpblhGYWRlMihfaW5BLCBfaW5CLCBfcGFuKTs+Cgl9",
  sl.annotateFunction(function (_inA, _inB, _pan) {
    /* Primitive */
    return sc.LinXFade2(_inA, _inB, _pan);
  }, ["inA", "inB", "pan"]),
], [
  ["lpf"],
  ["in", "freq"],
  "eyA6aW4gOmZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McGYoX2luLCBfZnJlcSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq) {
    /* Primitive */
    return sc.Lpf(_in, _freq);
  }, ["in", "freq"]),
], [
  ["lpz1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McHoxKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Lpz1(_in);
  }, ["in"]),
], [
  ["lpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McHoyKF9pbik7PgoJfQ==",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Lpz2(_in);
  }, ["in"]),
], [
  ["mVerb"],
  [
    "in1",
    "in2",
    "dampingFreq",
    "density",
    "bandwidthFreq",
    "decay",
    "predelay",
    "size",
    "gain",
    "mix",
    "earlyMix",
  ],
  "eyA6aW4xIDppbjIgOmRhbXBpbmdGcmVxIDpkZW5zaXR5IDpiYW5kd2lkdGhGcmVxIDpkZWNheSA6cHJlZGVsYXkgOnNpemUgOmdhaW4gOm1peCA6ZWFybHlNaXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NVmVyYihfaW4xLCBfaW4yLCBfZGFtcGluZ0ZyZXEsIF9kZW5zaXR5LCBfYmFuZHdpZHRoRnJlcSwgX2RlY2F5LCBfcHJlZGVsYXksIF9zaXplLCBfZ2FpbiwgX21peCwgX2Vhcmx5TWl4KTs+Cgl9",
  sl.annotateFunction(
    function (
      _in1,
      _in2,
      _dampingFreq,
      _density,
      _bandwidthFreq,
      _decay,
      _predelay,
      _size,
      _gain,
      _mix,
      _earlyMix,
    ) {
      /* Primitive */
      return sc.MVerb(
        _in1,
        _in2,
        _dampingFreq,
        _density,
        _bandwidthFreq,
        _decay,
        _predelay,
        _size,
        _gain,
        _mix,
        _earlyMix,
      );
    },
    [
      "in1",
      "in2",
      "dampingFreq",
      "density",
      "bandwidthFreq",
      "decay",
      "predelay",
      "size",
      "gain",
      "mix",
      "earlyMix",
    ],
  ),
], [
  ["mantissaMask"],
  ["in", "bits"],
  "eyA6aW4gOmJpdHMgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYW50aXNzYU1hc2soX2luLCBfYml0cyk7PgoJfQ==",
  sl.annotateFunction(function (_in, _bits) {
    /* Primitive */
    return sc.MantissaMask(_in, _bits);
  }, ["in", "bits"]),
], [
  ["midEq"],
  ["in", "freq", "rq", "db"],
  "eyA6aW4gOmZyZXEgOnJxIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZEVxKF9pbiwgX2ZyZXEsIF9ycSwgX2RiKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _rq, _db) {
    /* Primitive */
    return sc.MidEq(_in, _freq, _rq, _db);
  }, ["in", "freq", "rq", "db"]),
], [
  ["moogFf"],
  ["in", "freq", "gain", "reset"],
  "eyA6aW4gOmZyZXEgOmdhaW4gOnJlc2V0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9vZ0ZmKF9pbiwgX2ZyZXEsIF9nYWluLCBfcmVzZXQpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _gain, _reset) {
    /* Primitive */
    return sc.MoogFf(_in, _freq, _gain, _reset);
  }, ["in", "freq", "gain", "reset"]),
], [
  ["moogVcf"],
  ["in", "fco", "res"],
  "eyA6aW4gOmZjbyA6cmVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9vZ1ZjZihfaW4sIF9mY28sIF9yZXMpOz4KCX0=",
  sl.annotateFunction(function (_in, _fco, _res) {
    /* Primitive */
    return sc.MoogVcf(_in, _fco, _res);
  }, ["in", "fco", "res"]),
], [
  ["normalizer"],
  ["in", "level", "dur"],
  "eyA6aW4gOmxldmVsIDpkdXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ob3JtYWxpemVyKF9pbiwgX2xldmVsLCBfZHVyKTs+Cgl9",
  sl.annotateFunction(function (_in, _level, _dur) {
    /* Primitive */
    return sc.Normalizer(_in, _level, _dur);
  }, ["in", "level", "dur"]),
], [
  ["onePole"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PbmVQb2xlKF9pbiwgX2NvZWYpOz4KCX0=",
  sl.annotateFunction(function (_in, _coef) {
    /* Primitive */
    return sc.OnePole(_in, _coef);
  }, ["in", "coef"]),
], [
  ["oneZero"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PbmVaZXJvKF9pbiwgX2NvZWYpOz4KCX0=",
  sl.annotateFunction(function (_in, _coef) {
    /* Primitive */
    return sc.OneZero(_in, _coef);
  }, ["in", "coef"]),
], [
  ["pan2"],
  ["in", "pos", "level"],
  "eyA6aW4gOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QYW4yKF9pbiwgX3BvcywgX2xldmVsKTs+Cgl9",
  sl.annotateFunction(function (_in, _pos, _level) {
    /* Primitive */
    return sc.Pan2(_in, _pos, _level);
  }, ["in", "pos", "level"]),
], [
  ["panB"],
  ["in", "azimuth", "elevation", "gain"],
  "eyA6aW4gOmF6aW11dGggOmVsZXZhdGlvbiA6Z2FpbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBhbkIoX2luLCBfYXppbXV0aCwgX2VsZXZhdGlvbiwgX2dhaW4pOz4KCX0=",
  sl.annotateFunction(function (_in, _azimuth, _elevation, _gain) {
    /* Primitive */
    return sc.PanB(_in, _azimuth, _elevation, _gain);
  }, ["in", "azimuth", "elevation", "gain"]),
], [
  ["panB2"],
  ["input", "azimuth", "gain"],
  "eyA6aW5wdXQgOmF6aW11dGggOmdhaW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QYW5CMihfaW5wdXQsIF9hemltdXRoLCBfZ2Fpbik7PgoJfQ==",
  sl.annotateFunction(function (_input, _azimuth, _gain) {
    /* Primitive */
    return sc.PanB2(_input, _azimuth, _gain);
  }, ["input", "azimuth", "gain"]),
], [
  ["peakFollower"],
  ["in", "decay"],
  "eyA6aW4gOmRlY2F5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUGVha0ZvbGxvd2VyKF9pbiwgX2RlY2F5KTs+Cgl9",
  sl.annotateFunction(function (_in, _decay) {
    /* Primitive */
    return sc.PeakFollower(_in, _decay);
  }, ["in", "decay"]),
], [
  ["pitchFollower"],
  [
    "in",
    "initFreq",
    "minFreq",
    "maxFreq",
    "execFreq",
    "maxBinsPerOctave",
    "median",
    "ampThreshold",
    "peakThreshold",
    "downSample",
    "clar",
  ],
  "eyA6aW4gOmluaXRGcmVxIDptaW5GcmVxIDptYXhGcmVxIDpleGVjRnJlcSA6bWF4Qmluc1Blck9jdGF2ZSA6bWVkaWFuIDphbXBUaHJlc2hvbGQgOnBlYWtUaHJlc2hvbGQgOmRvd25TYW1wbGUgOmNsYXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaXRjaChfaW4sIF9pbml0RnJlcSwgX21pbkZyZXEsIF9tYXhGcmVxLCBfZXhlY0ZyZXEsIF9tYXhCaW5zUGVyT2N0YXZlLCBfbWVkaWFuLCBfYW1wVGhyZXNob2xkLCBfcGVha1RocmVzaG9sZCwgX2Rvd25TYW1wbGUsIF9jbGFyKTs+Cgl9",
  sl.annotateFunction(
    function (
      _in,
      _initFreq,
      _minFreq,
      _maxFreq,
      _execFreq,
      _maxBinsPerOctave,
      _median,
      _ampThreshold,
      _peakThreshold,
      _downSample,
      _clar,
    ) {
      /* Primitive */
      return sc.Pitch(
        _in,
        _initFreq,
        _minFreq,
        _maxFreq,
        _execFreq,
        _maxBinsPerOctave,
        _median,
        _ampThreshold,
        _peakThreshold,
        _downSample,
        _clar,
      );
    },
    [
      "in",
      "initFreq",
      "minFreq",
      "maxFreq",
      "execFreq",
      "maxBinsPerOctave",
      "median",
      "ampThreshold",
      "peakThreshold",
      "downSample",
      "clar",
    ],
  ),
], [
  ["pitchShift"],
  ["in", "windowSize", "pitchRatio", "pitchDispersion", "timeDispersion"],
  "eyA6aW4gOndpbmRvd1NpemUgOnBpdGNoUmF0aW8gOnBpdGNoRGlzcGVyc2lvbiA6dGltZURpc3BlcnNpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaXRjaFNoaWZ0KF9pbiwgX3dpbmRvd1NpemUsIF9waXRjaFJhdGlvLCBfcGl0Y2hEaXNwZXJzaW9uLCBfdGltZURpc3BlcnNpb24pOz4KCX0=",
  sl.annotateFunction(
    function (
      _in,
      _windowSize,
      _pitchRatio,
      _pitchDispersion,
      _timeDispersion,
    ) {
      /* Primitive */
      return sc.PitchShift(
        _in,
        _windowSize,
        _pitchRatio,
        _pitchDispersion,
        _timeDispersion,
      );
    },
    ["in", "windowSize", "pitchRatio", "pitchDispersion", "timeDispersion"],
  ),
], [
  ["pluck"],
  ["in", "trig", "maxdelaytime", "delaytime", "decaytime", "coef"],
  "eyA6aW4gOnRyaWcgOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QbHVjayhfaW4sIF90cmlnLCBfbWF4ZGVsYXl0aW1lLCBfZGVsYXl0aW1lLCBfZGVjYXl0aW1lLCBfY29lZik7PgoJfQ==",
  sl.annotateFunction(
    function (_in, _trig, _maxdelaytime, _delaytime, _decaytime, _coef) {
      /* Primitive */
      return sc.Pluck(_in, _trig, _maxdelaytime, _delaytime, _decaytime, _coef);
    },
    ["in", "trig", "maxdelaytime", "delaytime", "decaytime", "coef"],
  ),
], [
  ["resonz"],
  ["in", "freq", "bwr"],
  "eyA6aW4gOmZyZXEgOmJ3ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJlc29ueihfaW4sIF9mcmVxLCBfYndyKTs+Cgl9",
  sl.annotateFunction(function (_in, _freq, _bwr) {
    /* Primitive */
    return sc.Resonz(_in, _freq, _bwr);
  }, ["in", "freq", "bwr"]),
], [
  ["rhpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmhwZihfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.Rhpf(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["ringz"],
  ["in", "freq", "decaytime"],
  "eyA6aW4gOmZyZXEgOmRlY2F5dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJpbmd6KF9pbiwgX2ZyZXEsIF9kZWNheXRpbWUpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _decaytime) {
    /* Primitive */
    return sc.Ringz(_in, _freq, _decaytime);
  }, ["in", "freq", "decaytime"]),
], [
  ["rlpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmxwZihfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  sl.annotateFunction(function (_in, _freq, _rq) {
    /* Primitive */
    return sc.Rlpf(_in, _freq, _rq);
  }, ["in", "freq", "rq"]),
], [
  ["runningMax"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SdW5uaW5nTWF4KF9pbiwgX3RyaWcpOz4KCX0=",
  sl.annotateFunction(function (_in, _trig) {
    /* Primitive */
    return sc.RunningMax(_in, _trig);
  }, ["in", "trig"]),
], [
  ["runningSum"],
  ["in", "numsamp"],
  "eyA6aW4gOm51bXNhbXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SdW5uaW5nU3VtKF9pbiwgX251bXNhbXApOz4KCX0=",
  sl.annotateFunction(function (_in, _numsamp) {
    /* Primitive */
    return sc.RunningSum(_in, _numsamp);
  }, ["in", "numsamp"]),
], [
  ["sanitize"],
  ["in", "replace"],
  "eyA6aW4gOnJlcGxhY2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW5pdGl6ZShfaW4sIF9yZXBsYWNlKTs+Cgl9",
  sl.annotateFunction(function (_in, _replace) {
    /* Primitive */
    return sc.Sanitize(_in, _replace);
  }, ["in", "replace"]),
], [
  ["schmidt"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNjaG1pZHQoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lo, _hi) {
    /* Primitive */
    return sc.Schmidt(_in, _lo, _hi);
  }, ["in", "lo", "hi"]),
], [
  ["slew"],
  ["in", "up", "dn"],
  "eyA6aW4gOnVwIDpkbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNsZXcoX2luLCBfdXAsIF9kbik7PgoJfQ==",
  sl.annotateFunction(function (_in, _up, _dn) {
    /* Primitive */
    return sc.Slew(_in, _up, _dn);
  }, ["in", "up", "dn"]),
], [
  ["slope"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TbG9wZShfaW4pOz4KCX0=",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.Slope(_in);
  }, ["in"]),
], [
  ["spring"],
  ["in", "spring", "damp"],
  "eyA6aW4gOnNwcmluZyA6ZGFtcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNwcmluZyhfaW4sIF9zcHJpbmcsIF9kYW1wKTs+Cgl9",
  sl.annotateFunction(function (_in, _spring, _damp) {
    /* Primitive */
    return sc.Spring(_in, _spring, _damp);
  }, ["in", "spring", "damp"]),
], [
  ["tDelay"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlREZWxheShfaW4sIF9kdXIpOz4KCX0=",
  sl.annotateFunction(function (_in, _dur) {
    /* Primitive */
    return sc.TDelay(_in, _dur);
  }, ["in", "dur"]),
], [
  ["trig"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWcoX2luLCBfZHVyKTs+Cgl9",
  sl.annotateFunction(function (_in, _dur) {
    /* Primitive */
    return sc.Trig(_in, _dur);
  }, ["in", "dur"]),
], [
  ["trig1"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWcxKF9pbiwgX2R1cik7PgoJfQ==",
  sl.annotateFunction(function (_in, _dur) {
    /* Primitive */
    return sc.Trig1(_in, _dur);
  }, ["in", "dur"]),
], [
  ["twIndex"],
  ["input", "normalize", "array"],
  "eyA6aW5wdXQgOm5vcm1hbGl6ZSA6YXJyYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ud0luZGV4KF9pbnB1dCwgX25vcm1hbGl6ZSwgX2FycmF5KTs+Cgl9",
  sl.annotateFunction(function (_input, _normalize, _array) {
    /* Primitive */
    return sc.TwIndex(_input, _normalize, _array);
  }, ["input", "normalize", "array"]),
], [
  ["twoPole"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlR3b1BvbGUoX2luLCBfZnJlcSwgX3JhZGl1cyk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _radius) {
    /* Primitive */
    return sc.TwoPole(_in, _freq, _radius);
  }, ["in", "freq", "radius"]),
], [
  ["twoZero"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlR3b1plcm8oX2luLCBfZnJlcSwgX3JhZGl1cyk7PgoJfQ==",
  sl.annotateFunction(function (_in, _freq, _radius) {
    /* Primitive */
    return sc.TwoZero(_in, _freq, _radius);
  }, ["in", "freq", "radius"]),
], [
  ["xFade2"],
  ["inA", "inB", "pan", "level"],
  "eyA6aW5BIDppbkIgOnBhbiA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5YRmFkZTIoX2luQSwgX2luQiwgX3BhbiwgX2xldmVsKTs+Cgl9",
  sl.annotateFunction(function (_inA, _inB, _pan, _level) {
    /* Primitive */
    return sc.XFade2(_inA, _inB, _pan, _level);
  }, ["inA", "inB", "pan", "level"]),
], [
  ["zeroCrossing"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5aZXJvQ3Jvc3NpbmcoX2luKTs+Cgl9",
  sl.annotateFunction(function (_in) {
    /* Primitive */
    return sc.ZeroCrossing(_in);
  }, ["in"]),
]]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["firstOrderFilterSection", "fos"],
  ["in", "a0", "a1", "b1"],
  "eyA6aW4gOmEwIDphMSA6YjEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb3MoX2luLCBfYTAsIF9hMSwgX2IxKTs+Cgl9",
  sl.annotateFunction(function (_in, _a0, _a1, _b1) {
    /* Primitive */
    return sc.Fos(_in, _a0, _a1, _b1);
  }, ["in", "a0", "a1", "b1"]),
], [
  ["secondOrderFilterSection", "sos"],
  ["in", "a0", "a1", "a2", "b1", "b2"],
  "eyA6aW4gOmEwIDphMSA6YTIgOmIxIDpiMiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNvcyhfaW4sIF9hMCwgX2ExLCBfYTIsIF9iMSwgX2IyKTs+Cgl9",
  sl.annotateFunction(function (_in, _a0, _a1, _a2, _b1, _b2) {
    /* Primitive */
    return sc.Sos(_in, _a0, _a1, _a2, _b1, _b2);
  }, ["in", "a0", "a1", "a2", "b1", "b2"]),
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["ampComp"],
    ["freq", "root", "exp"],
    "eyA6ZnJlcSA6cm9vdCA6ZXhwIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wQ29tcChfZnJlcSwgX3Jvb3QsIF9leHApOz4KCX0=",
    sl.annotateFunction(function (_freq, _root, _exp) {
      /* Primitive */
      return sc.AmpComp(_freq, _root, _exp);
    }, ["freq", "root", "exp"]),
  ], [
    ["ampCompA"],
    ["freq", "root", "minAmp", "rootAmp"],
    "eyA6ZnJlcSA6cm9vdCA6bWluQW1wIDpyb290QW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wQ29tcEEoX2ZyZXEsIF9yb290LCBfbWluQW1wLCBfcm9vdEFtcCk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _root, _minAmp, _rootAmp) {
      /* Primitive */
      return sc.AmpCompA(_freq, _root, _minAmp, _rootAmp);
    }, ["freq", "root", "minAmp", "rootAmp"]),
  ], [
    ["blip"],
    ["freq", "numharm"],
    "eyA6ZnJlcSA6bnVtaGFybSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJsaXAoX2ZyZXEsIF9udW1oYXJtKTs+Cgl9",
    sl.annotateFunction(function (_freq, _numharm) {
      /* Primitive */
      return sc.Blip(_freq, _numharm);
    }, ["freq", "numharm"]),
  ], [
    ["bufDetectIndex"],
    ["bufnum", "input"],
    "eyA6YnVmbnVtIDppbnB1dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRldGVjdEluZGV4KF9idWZudW0sIF9pbnB1dCk7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _input) {
      /* Primitive */
      return sc.DetectIndex(_bufnum, _input);
    }, ["bufnum", "input"]),
  ], [
    ["bufDur"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmRHVyKF9idWZudW0pOz4KCX0=",
    sl.annotateFunction(function (_bufnum) {
      /* Primitive */
      return sc.BufDur(_bufnum);
    }, ["bufnum"]),
  ], [
    ["bufFrames"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmRnJhbWVzKF9idWZudW0pOz4KCX0=",
    sl.annotateFunction(function (_bufnum) {
      /* Primitive */
      return sc.BufFrames(_bufnum);
    }, ["bufnum"]),
  ], [
    ["bufIndexClip"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluZGV4KF9idWZudW0sIF9pbik7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _in) {
      /* Primitive */
      return sc.Index(_bufnum, _in);
    }, ["bufnum", "in"]),
  ], [
    ["bufIndexWrap"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldyYXBJbmRleChfYnVmbnVtLCBfaW4pOz4KCX0=",
    sl.annotateFunction(function (_bufnum, _in) {
      /* Primitive */
      return sc.WrapIndex(_bufnum, _in);
    }, ["bufnum", "in"]),
  ], [
    ["bufRateScale"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmUmF0ZVNjYWxlKF9idWZudW0pOz4KCX0=",
    sl.annotateFunction(function (_bufnum) {
      /* Primitive */
      return sc.BufRateScale(_bufnum);
    }, ["bufnum"]),
  ], [
    ["bufSampleRate"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmU2FtcGxlUmF0ZShfYnVmbnVtKTs+Cgl9",
    sl.annotateFunction(function (_bufnum) {
      /* Primitive */
      return sc.BufSampleRate(_bufnum);
    }, ["bufnum"]),
  ], [
    ["bufWr"],
    ["bufnum", "phase", "loop", "inputList"],
    "eyA6YnVmbnVtIDpwaGFzZSA6bG9vcCA6aW5wdXRMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmV3IoX2J1Zm51bSwgX3BoYXNlLCBfbG9vcCwgX2lucHV0TGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _phase, _loop, _inputList) {
      /* Primitive */
      return sc.BufWr(_bufnum, _phase, _loop, _inputList);
    }, ["bufnum", "phase", "loop", "inputList"]),
  ], [
    ["clearBuf"],
    ["buf"],
    "eyA6YnVmIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ2xlYXJCdWYoX2J1Zik7PgoJfQ==",
    sl.annotateFunction(function (_buf) {
      /* Primitive */
      return sc.ClearBuf(_buf);
    }, ["buf"]),
  ], [
    ["coinGate"],
    ["prob", "in"],
    "eyA6cHJvYiA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db2luR2F0ZShfcHJvYiwgX2luKTs+Cgl9",
    sl.annotateFunction(function (_prob, _in) {
      /* Primitive */
      return sc.CoinGate(_prob, _in);
    }, ["prob", "in"]),
  ], [
    ["crackle"],
    ["chaosParam"],
    "eyA6Y2hhb3NQYXJhbSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNyYWNrbGUoX2NoYW9zUGFyYW0pOz4KCX0=",
    sl.annotateFunction(function (_chaosParam) {
      /* Primitive */
      return sc.Crackle(_chaosParam);
    }, ["chaosParam"]),
  ], [
    ["cuspL"],
    ["freq", "a", "b", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DdXNwTChfZnJlcSwgX2EsIF9iLCBfeGkpOz4KCX0=",
    sl.annotateFunction(function (_freq, _a, _b, _xi) {
      /* Primitive */
      return sc.CuspL(_freq, _a, _b, _xi);
    }, ["freq", "a", "b", "xi"]),
  ], [
    ["cuspN"],
    ["freq", "a", "b", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DdXNwTihfZnJlcSwgX2EsIF9iLCBfeGkpOz4KCX0=",
    sl.annotateFunction(function (_freq, _a, _b, _xi) {
      /* Primitive */
      return sc.CuspN(_freq, _a, _b, _xi);
    }, ["freq", "a", "b", "xi"]),
  ], [
    ["dbrown"],
    ["length", "lo", "hi", "step"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgOnN0ZXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYnJvd24oX2xlbmd0aCwgX2xvLCBfaGksIF9zdGVwKTs+Cgl9",
    sl.annotateFunction(function (_length, _lo, _hi, _step) {
      /* Primitive */
      return sc.Dbrown(_length, _lo, _hi, _step);
    }, ["length", "lo", "hi", "step"]),
  ], [
    ["dbufrd"],
    ["bufnum", "phase", "loop"],
    "eyA6YnVmbnVtIDpwaGFzZSA6bG9vcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRidWZyZChfYnVmbnVtLCBfcGhhc2UsIF9sb29wKTs+Cgl9",
    sl.annotateFunction(function (_bufnum, _phase, _loop) {
      /* Primitive */
      return sc.Dbufrd(_bufnum, _phase, _loop);
    }, ["bufnum", "phase", "loop"]),
  ], [
    ["dbufwr"],
    ["bufnum", "phase", "input", "loop"],
    "eyA6YnVmbnVtIDpwaGFzZSA6aW5wdXQgOmxvb3AgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYnVmd3IoX2J1Zm51bSwgX3BoYXNlLCBfaW5wdXQsIF9sb29wKTs+Cgl9",
    sl.annotateFunction(function (_bufnum, _phase, _input, _loop) {
      /* Primitive */
      return sc.Dbufwr(_bufnum, _phase, _input, _loop);
    }, ["bufnum", "phase", "input", "loop"]),
  ], [
    ["dc"],
    ["in"],
    "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYyhfaW4pOz4KCX0=",
    sl.annotateFunction(function (_in) {
      /* Primitive */
      return sc.Dc(_in);
    }, ["in"]),
  ], [
    ["ddup"],
    ["n", "in"],
    "eyA6biA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZHVwKF9uLCBfaW4pOz4KCX0=",
    sl.annotateFunction(function (_n, _in) {
      /* Primitive */
      return sc.Ddup(_n, _in);
    }, ["n", "in"]),
  ], [
    ["demandEnvGen"],
    [
      "level",
      "dur",
      "shape",
      "curve",
      "gate",
      "reset",
      "levelScale",
      "levelBias",
      "timeScale",
      "doneAction",
    ],
    "eyA6bGV2ZWwgOmR1ciA6c2hhcGUgOmN1cnZlIDpnYXRlIDpyZXNldCA6bGV2ZWxTY2FsZSA6bGV2ZWxCaWFzIDp0aW1lU2NhbGUgOmRvbmVBY3Rpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZW1hbmRFbnZHZW4oX2xldmVsLCBfZHVyLCBfc2hhcGUsIF9jdXJ2ZSwgX2dhdGUsIF9yZXNldCwgX2xldmVsU2NhbGUsIF9sZXZlbEJpYXMsIF90aW1lU2NhbGUsIF9kb25lQWN0aW9uKTs+Cgl9",
    sl.annotateFunction(
      function (
        _level,
        _dur,
        _shape,
        _curve,
        _gate,
        _reset,
        _levelScale,
        _levelBias,
        _timeScale,
        _doneAction,
      ) {
        /* Primitive */
        return sc.DemandEnvGen(
          _level,
          _dur,
          _shape,
          _curve,
          _gate,
          _reset,
          _levelScale,
          _levelBias,
          _timeScale,
          _doneAction,
        );
      },
      [
        "level",
        "dur",
        "shape",
        "curve",
        "gate",
        "reset",
        "levelScale",
        "levelBias",
        "timeScale",
        "doneAction",
      ],
    ),
  ], [
    ["dgeom"],
    ["start", "grow", "length"],
    "eyA6c3RhcnQgOmdyb3cgOmxlbmd0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRnZW9tKF9zdGFydCwgX2dyb3csIF9sZW5ndGgpOz4KCX0=",
    sl.annotateFunction(function (_start, _grow, _length) {
      /* Primitive */
      return sc.Dgeom(_start, _grow, _length);
    }, ["start", "grow", "length"]),
  ], [
    ["dibrown"],
    ["length", "lo", "hi", "step"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgOnN0ZXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaWJyb3duKF9sZW5ndGgsIF9sbywgX2hpLCBfc3RlcCk7PgoJfQ==",
    sl.annotateFunction(function (_length, _lo, _hi, _step) {
      /* Primitive */
      return sc.Dibrown(_length, _lo, _hi, _step);
    }, ["length", "lo", "hi", "step"]),
  ], [
    ["diwhite"],
    ["length", "lo", "hi"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaXdoaXRlKF9sZW5ndGgsIF9sbywgX2hpKTs+Cgl9",
    sl.annotateFunction(function (_length, _lo, _hi) {
      /* Primitive */
      return sc.Diwhite(_length, _lo, _hi);
    }, ["length", "lo", "hi"]),
  ], [
    ["drand"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRyYW5kKF9yZXBlYXRzLCBfbGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Drand(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["dseq"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXEoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Dseq(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["dser"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXIoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Dser(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["dseries"],
    ["length", "start", "step"],
    "eyA6bGVuZ3RoIDpzdGFydCA6c3RlcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXJpZXMoX2xlbmd0aCwgX3N0YXJ0LCBfc3RlcCk7PgoJfQ==",
    sl.annotateFunction(function (_length, _start, _step) {
      /* Primitive */
      return sc.Dseries(_length, _start, _step);
    }, ["length", "start", "step"]),
  ], [
    ["dshuf"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzaHVmKF9yZXBlYXRzLCBfbGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Dshuf(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["durationGate"],
    ["dur"],
    "eyA6ZHVyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRHVyYXRpb25HYXRlKF9kdXIpOz4KCX0=",
    sl.annotateFunction(function (_dur) {
      /* Primitive */
      return sc.DurationGate(_dur);
    }, ["dur"]),
  ], [
    ["dust"],
    ["density"],
    "eyA6ZGVuc2l0eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR1c3QoX2RlbnNpdHkpOz4KCX0=",
    sl.annotateFunction(function (_density) {
      /* Primitive */
      return sc.Dust(_density);
    }, ["density"]),
  ], [
    ["dust2"],
    ["density"],
    "eyA6ZGVuc2l0eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR1c3QyKF9kZW5zaXR5KTs+Cgl9",
    sl.annotateFunction(function (_density) {
      /* Primitive */
      return sc.Dust2(_density);
    }, ["density"]),
  ], [
    ["duty"],
    ["dur", "reset", "level"],
    "eyA6ZHVyIDpyZXNldCA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EdXR5KF9kdXIsIF9yZXNldCwgMCwgX2xldmVsKTs+Cgl9",
    sl.annotateFunction(function (_dur, _reset, _level) {
      /* Primitive */
      return sc.Duty(_dur, _reset, 0, _level);
    }, ["dur", "reset", "level"]),
  ], [
    ["dwhite"],
    ["length", "lo", "hi"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ed2hpdGUoX2xlbmd0aCwgX2xvLCBfaGkpOz4KCX0=",
    sl.annotateFunction(function (_length, _lo, _hi) {
      /* Primitive */
      return sc.Dwhite(_length, _lo, _hi);
    }, ["length", "lo", "hi"]),
  ], [
    ["dwrand"],
    ["repeats", "weights", "list"],
    "eyA6cmVwZWF0cyA6d2VpZ2h0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR3cmFuZChfcmVwZWF0cywgX3dlaWdodHMsIF9saXN0KTs+Cgl9",
    sl.annotateFunction(function (_repeats, _weights, _list) {
      /* Primitive */
      return sc.Dwrand(_repeats, _weights, _list);
    }, ["repeats", "weights", "list"]),
  ], [
    ["dxrand"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR4cmFuZChfcmVwZWF0cywgX2xpc3QpOz4KCX0=",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Dxrand(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["envGen"],
    ["gate", "levelScale", "levelBias", "timeScale", "doneAction", "envelope"],
    "eyA6Z2F0ZSA6bGV2ZWxTY2FsZSA6bGV2ZWxCaWFzIDp0aW1lU2NhbGUgOmRvbmVBY3Rpb24gOmVudmVsb3BlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRW52R2VuKF9nYXRlLCBfbGV2ZWxTY2FsZSwgX2xldmVsQmlhcywgX3RpbWVTY2FsZSwgX2RvbmVBY3Rpb24sIF9lbnZlbG9wZSk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _gate,
        _levelScale,
        _levelBias,
        _timeScale,
        _doneAction,
        _envelope,
      ) {
        /* Primitive */
        return sc.EnvGen(
          _gate,
          _levelScale,
          _levelBias,
          _timeScale,
          _doneAction,
          _envelope,
        );
      },
      [
        "gate",
        "levelScale",
        "levelBias",
        "timeScale",
        "doneAction",
        "envelope",
      ],
    ),
  ], [
    ["envTrapezoid"],
    ["trig", "dur", "shape", "skew"],
    "eyA6dHJpZyA6ZHVyIDpzaGFwZSA6c2tldyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkVudlRyYXBlem9pZChfdHJpZywgX2R1ciwgX3NoYXBlLCBfc2tldyk7PgoJfQ==",
    sl.annotateFunction(function (_trig, _dur, _shape, _skew) {
      /* Primitive */
      return sc.EnvTrapezoid(_trig, _dur, _shape, _skew);
    }, ["trig", "dur", "shape", "skew"]),
  ], [
    ["expRand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRXhwUmFuZChfbG8sIF9oaSk7PgoJfQ==",
    sl.annotateFunction(function (_lo, _hi) {
      /* Primitive */
      return sc.ExpRand(_lo, _hi);
    }, ["lo", "hi"]),
  ], [
    ["fSinOsc"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRlNpbk9zYyhfZnJlcSwgX2lwaGFzZSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.FSinOsc(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["fbSineC"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVDKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      /* Primitive */
      return sc.FbSineC(_freq, _im, _fb, _a, _c, _xi, _yi);
    }, ["freq", "im", "fb", "a", "c", "xi", "yi"]),
  ], [
    ["fbSineL"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVMKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      /* Primitive */
      return sc.FbSineL(_freq, _im, _fb, _a, _c, _xi, _yi);
    }, ["freq", "im", "fb", "a", "c", "xi", "yi"]),
  ], [
    ["fbSineN"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVOKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      /* Primitive */
      return sc.FbSineN(_freq, _im, _fb, _a, _c, _xi, _yi);
    }, ["freq", "im", "fb", "a", "c", "xi", "yi"]),
  ], [
    ["fft"],
    ["buffer", "in", "hop", "wintype", "active", "winsize"],
    "eyA6YnVmZmVyIDppbiA6aG9wIDp3aW50eXBlIDphY3RpdmUgOndpbnNpemUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GZnQoX2J1ZmZlciwgX2luLCBfaG9wLCBfd2ludHlwZSwgX2FjdGl2ZSwgX3dpbnNpemUpOz4KCX0=",
    sl.annotateFunction(
      function (_buffer, _in, _hop, _wintype, _active, _winsize) {
        /* Primitive */
        return sc.Fft(_buffer, _in, _hop, _wintype, _active, _winsize);
      },
      ["buffer", "in", "hop", "wintype", "active", "winsize"],
    ),
  ], [
    ["formant"],
    ["fundfreq", "formfreq", "bwfreq"],
    "eyA6ZnVuZGZyZXEgOmZvcm1mcmVxIDpid2ZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb3JtYW50KF9mdW5kZnJlcSwgX2Zvcm1mcmVxLCBfYndmcmVxKTs+Cgl9",
    sl.annotateFunction(function (_fundfreq, _formfreq, _bwfreq) {
      /* Primitive */
      return sc.Formant(_fundfreq, _formfreq, _bwfreq);
    }, ["fundfreq", "formfreq", "bwfreq"]),
  ], [
    ["freeSelfWhenDone"],
    ["src"],
    "eyA6c3JjIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlZVNlbGZXaGVuRG9uZShfc3JjKTs+Cgl9",
    sl.annotateFunction(function (_src) {
      /* Primitive */
      return sc.FreeSelfWhenDone(_src);
    }, ["src"]),
  ], [
    ["gbmanL"],
    ["freq", "xi", "yi"],
    "eyA6ZnJlcSA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2JtYW5MKF9mcmVxLCBfeGksIF95aSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _xi, _yi) {
      /* Primitive */
      return sc.GbmanL(_freq, _xi, _yi);
    }, ["freq", "xi", "yi"]),
  ], [
    ["gbmanN"],
    ["freq", "xi", "yi"],
    "eyA6ZnJlcSA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2JtYW5OKF9mcmVxLCBfeGksIF95aSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _xi, _yi) {
      /* Primitive */
      return sc.GbmanN(_freq, _xi, _yi);
    }, ["freq", "xi", "yi"]),
  ], [
    ["gendy1"],
    [
      "ampdist",
      "durdist",
      "adparam",
      "ddparam",
      "minfreq",
      "maxfreq",
      "ampscale",
      "durscale",
      "initCPs",
      "knum",
    ],
    "eyA6YW1wZGlzdCA6ZHVyZGlzdCA6YWRwYXJhbSA6ZGRwYXJhbSA6bWluZnJlcSA6bWF4ZnJlcSA6YW1wc2NhbGUgOmR1cnNjYWxlIDppbml0Q1BzIDprbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2VuZHkxKF9hbXBkaXN0LCBfZHVyZGlzdCwgX2FkcGFyYW0sIF9kZHBhcmFtLCBfbWluZnJlcSwgX21heGZyZXEsIF9hbXBzY2FsZSwgX2R1cnNjYWxlLCBfaW5pdENQcywgX2tudW0pOz4KCX0=",
    sl.annotateFunction(
      function (
        _ampdist,
        _durdist,
        _adparam,
        _ddparam,
        _minfreq,
        _maxfreq,
        _ampscale,
        _durscale,
        _initCPs,
        _knum,
      ) {
        /* Primitive */
        return sc.Gendy1(
          _ampdist,
          _durdist,
          _adparam,
          _ddparam,
          _minfreq,
          _maxfreq,
          _ampscale,
          _durscale,
          _initCPs,
          _knum,
        );
      },
      [
        "ampdist",
        "durdist",
        "adparam",
        "ddparam",
        "minfreq",
        "maxfreq",
        "ampscale",
        "durscale",
        "initCPs",
        "knum",
      ],
    ),
  ], [
    ["gendy2"],
    [
      "ampdist",
      "durdist",
      "adparam",
      "ddparam",
      "minfreq",
      "maxfreq",
      "ampscale",
      "durscale",
      "initCPs",
      "knum",
      "a",
      "c",
    ],
    "eyA6YW1wZGlzdCA6ZHVyZGlzdCA6YWRwYXJhbSA6ZGRwYXJhbSA6bWluZnJlcSA6bWF4ZnJlcSA6YW1wc2NhbGUgOmR1cnNjYWxlIDppbml0Q1BzIDprbnVtIDphIDpjIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2VuZHkyKF9hbXBkaXN0LCBfZHVyZGlzdCwgX2FkcGFyYW0sIF9kZHBhcmFtLCBfbWluZnJlcSwgX21heGZyZXEsIF9hbXBzY2FsZSwgX2R1cnNjYWxlLCBfaW5pdENQcywgX2tudW0sIF9hLCBfYyk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _ampdist,
        _durdist,
        _adparam,
        _ddparam,
        _minfreq,
        _maxfreq,
        _ampscale,
        _durscale,
        _initCPs,
        _knum,
        _a,
        _c,
      ) {
        /* Primitive */
        return sc.Gendy2(
          _ampdist,
          _durdist,
          _adparam,
          _ddparam,
          _minfreq,
          _maxfreq,
          _ampscale,
          _durscale,
          _initCPs,
          _knum,
          _a,
          _c,
        );
      },
      [
        "ampdist",
        "durdist",
        "adparam",
        "ddparam",
        "minfreq",
        "maxfreq",
        "ampscale",
        "durscale",
        "initCPs",
        "knum",
        "a",
        "c",
      ],
    ),
  ], [
    ["gendy3"],
    [
      "ampdist",
      "durdist",
      "adparam",
      "ddparam",
      "freq",
      "ampscale",
      "durscale",
      "initCPs",
      "knum",
    ],
    "eyA6YW1wZGlzdCA6ZHVyZGlzdCA6YWRwYXJhbSA6ZGRwYXJhbSA6ZnJlcSA6YW1wc2NhbGUgOmR1cnNjYWxlIDppbml0Q1BzIDprbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2VuZHkzKF9hbXBkaXN0LCBfZHVyZGlzdCwgX2FkcGFyYW0sIF9kZHBhcmFtLCBfZnJlcSwgX2FtcHNjYWxlLCBfZHVyc2NhbGUsIF9pbml0Q1BzLCBfa251bSk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _ampdist,
        _durdist,
        _adparam,
        _ddparam,
        _freq,
        _ampscale,
        _durscale,
        _initCPs,
        _knum,
      ) {
        /* Primitive */
        return sc.Gendy3(
          _ampdist,
          _durdist,
          _adparam,
          _ddparam,
          _freq,
          _ampscale,
          _durscale,
          _initCPs,
          _knum,
        );
      },
      [
        "ampdist",
        "durdist",
        "adparam",
        "ddparam",
        "freq",
        "ampscale",
        "durscale",
        "initCPs",
        "knum",
      ],
    ),
  ], [
    ["henonC"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25DKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _x0, _x1) {
      /* Primitive */
      return sc.HenonC(_freq, _a, _b, _x0, _x1);
    }, ["freq", "a", "b", "x0", "x1"]),
  ], [
    ["henonL"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25MKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _x0, _x1) {
      /* Primitive */
      return sc.HenonL(_freq, _a, _b, _x0, _x1);
    }, ["freq", "a", "b", "x0", "x1"]),
  ], [
    ["henonN"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25OKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _x0, _x1) {
      /* Primitive */
      return sc.HenonN(_freq, _a, _b, _x0, _x1);
    }, ["freq", "a", "b", "x0", "x1"]),
  ], [
    ["iRand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSVJhbmQoX2xvLCBfaGkpOz4KCX0=",
    sl.annotateFunction(function (_lo, _hi) {
      /* Primitive */
      return sc.IRand(_lo, _hi);
    }, ["lo", "hi"]),
  ], [
    ["ifft"],
    ["buffer", "wintype", "winsize"],
    "eyA6YnVmZmVyIDp3aW50eXBlIDp3aW5zaXplIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSWZmdChfYnVmZmVyLCBfd2ludHlwZSwgX3dpbnNpemUpOz4KCX0=",
    sl.annotateFunction(function (_buffer, _wintype, _winsize) {
      /* Primitive */
      return sc.Ifft(_buffer, _wintype, _winsize);
    }, ["buffer", "wintype", "winsize"]),
  ], [
    ["impulse"],
    ["freq", "phase"],
    "eyA6ZnJlcSA6cGhhc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JbXB1bHNlKF9mcmVxLCBfcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_freq, _phase) {
      /* Primitive */
      return sc.Impulse(_freq, _phase);
    }, ["freq", "phase"]),
  ], [
    ["indexInBetween"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluZGV4SW5CZXR3ZWVuKF9idWZudW0sIF9pbik7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _in) {
      /* Primitive */
      return sc.IndexInBetween(_bufnum, _in);
    }, ["bufnum", "in"]),
  ], [
    ["keyState"],
    ["keycode", "minval", "maxval", "lag"],
    "eyA6a2V5Y29kZSA6bWludmFsIDptYXh2YWwgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLktleVN0YXRlKF9rZXljb2RlLCBfbWludmFsLCBfbWF4dmFsLCBfbGFnKTs+Cgl9",
    sl.annotateFunction(function (_keycode, _minval, _maxval, _lag) {
      /* Primitive */
      return sc.KeyState(_keycode, _minval, _maxval, _lag);
    }, ["keycode", "minval", "maxval", "lag"]),
  ], [
    ["klang"],
    ["freqscale", "freqoffset", "specificationsListRef"],
    "eyA6ZnJlcXNjYWxlIDpmcmVxb2Zmc2V0IDpzcGVjaWZpY2F0aW9uc0xpc3RSZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LbGFuZyhfZnJlcXNjYWxlLCBfZnJlcW9mZnNldCwgX3NwZWNpZmljYXRpb25zTGlzdFJlZik7PgoJfQ==",
    sl.annotateFunction(
      function (_freqscale, _freqoffset, _specificationsListRef) {
        /* Primitive */
        return sc.Klang(_freqscale, _freqoffset, _specificationsListRef);
      },
      ["freqscale", "freqoffset", "specificationsListRef"],
    ),
  ], [
    ["latoocarfianC"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuQyhfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _d, _xi, _yi) {
      /* Primitive */
      return sc.LatoocarfianC(_freq, _a, _b, _c, _d, _xi, _yi);
    }, ["freq", "a", "b", "c", "d", "xi", "yi"]),
  ], [
    ["latoocarfianL"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuTChfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _d, _xi, _yi) {
      /* Primitive */
      return sc.LatoocarfianL(_freq, _a, _b, _c, _d, _xi, _yi);
    }, ["freq", "a", "b", "c", "d", "xi", "yi"]),
  ], [
    ["latoocarfianN"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuTihfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _d, _xi, _yi) {
      /* Primitive */
      return sc.LatoocarfianN(_freq, _a, _b, _c, _d, _xi, _yi);
    }, ["freq", "a", "b", "c", "d", "xi", "yi"]),
  ], [
    ["lfClipNoise"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmQ2xpcE5vaXNlKF9mcmVxKTs+Cgl9",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfClipNoise(_freq);
    }, ["freq"]),
  ], [
    ["lfCub"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZDdWIoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.LfCub(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["lfGauss"],
    ["duration", "width", "iphase", "loop", "doneAction"],
    "eyA6ZHVyYXRpb24gOndpZHRoIDppcGhhc2UgOmxvb3AgOmRvbmVBY3Rpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZkdhdXNzKF9kdXJhdGlvbiwgX3dpZHRoLCBfaXBoYXNlLCBfbG9vcCwgX2RvbmVBY3Rpb24pOz4KCX0=",
    sl.annotateFunction(
      function (_duration, _width, _iphase, _loop, _doneAction) {
        /* Primitive */
        return sc.LfGauss(_duration, _width, _iphase, _loop, _doneAction);
      },
      ["duration", "width", "iphase", "loop", "doneAction"],
    ),
  ], [
    ["lfNoise0"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UwKF9mcmVxKTs+Cgl9",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfNoise0(_freq);
    }, ["freq"]),
  ], [
    ["lfNoise1"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UxKF9mcmVxKTs+Cgl9",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfNoise1(_freq);
    }, ["freq"]),
  ], [
    ["lfNoise2"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UyKF9mcmVxKTs+Cgl9",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfNoise2(_freq);
    }, ["freq"]),
  ], [
    ["lfPar"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZQYXIoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.LfPar(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["lfPulse"],
    ["freq", "iphase", "width"],
    "eyA6ZnJlcSA6aXBoYXNlIDp3aWR0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmUHVsc2UoX2ZyZXEsIF9pcGhhc2UsIF93aWR0aCk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _iphase, _width) {
      /* Primitive */
      return sc.LfPulse(_freq, _iphase, _width);
    }, ["freq", "iphase", "width"]),
  ], [
    ["lfSaw"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZTYXcoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.LfSaw(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["lfTri"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZUcmkoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.LfTri(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["lfdClipNoise"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZENsaXBOb2lzZShfZnJlcSk7PgoJfQ==",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfdClipNoise(_freq);
    }, ["freq"]),
  ], [
    ["lfdNoise0"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMChfZnJlcSk7PgoJfQ==",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfdNoise0(_freq);
    }, ["freq"]),
  ], [
    ["lfdNoise1"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMShfZnJlcSk7PgoJfQ==",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfdNoise1(_freq);
    }, ["freq"]),
  ], [
    ["lfdNoise3"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMyhfZnJlcSk7PgoJfQ==",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.LfdNoise3(_freq);
    }, ["freq"]),
  ], [
    ["linCongC"],
    ["freq", "a", "c", "m", "xi"],
    "eyA6ZnJlcSA6YSA6YyA6bSA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5Db25nQyhfZnJlcSwgX2EsIF9jLCBfbSwgX3hpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _c, _m, _xi) {
      /* Primitive */
      return sc.LinCongC(_freq, _a, _c, _m, _xi);
    }, ["freq", "a", "c", "m", "xi"]),
  ], [
    ["linRand"],
    ["lo", "hi", "minmax"],
    "eyA6bG8gOmhpIDptaW5tYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5SYW5kKF9sbywgX2hpLCBfbWlubWF4KTs+Cgl9",
    sl.annotateFunction(function (_lo, _hi, _minmax) {
      /* Primitive */
      return sc.LinRand(_lo, _hi, _minmax);
    }, ["lo", "hi", "minmax"]),
  ], [
    ["linen"],
    ["gate", "attackTime", "susLevel", "releaseTime", "doneAction"],
    "eyA6Z2F0ZSA6YXR0YWNrVGltZSA6c3VzTGV2ZWwgOnJlbGVhc2VUaW1lIDpkb25lQWN0aW9uIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluZW4oX2dhdGUsIF9hdHRhY2tUaW1lLCBfc3VzTGV2ZWwsIF9yZWxlYXNlVGltZSwgX2RvbmVBY3Rpb24pOz4KCX0=",
    sl.annotateFunction(
      function (_gate, _attackTime, _susLevel, _releaseTime, _doneAction) {
        /* Primitive */
        return sc.Linen(
          _gate,
          _attackTime,
          _susLevel,
          _releaseTime,
          _doneAction,
        );
      },
      ["gate", "attackTime", "susLevel", "releaseTime", "doneAction"],
    ),
  ], [
    ["localOut"],
    ["channelsList"],
    "eyA6Y2hhbm5lbHNMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTG9jYWxPdXQoX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_channelsList) {
      /* Primitive */
      return sc.LocalOut(_channelsList);
    }, ["channelsList"]),
  ], [
    ["logistic"],
    ["chaosParam", "freq", "init"],
    "eyA6Y2hhb3NQYXJhbSA6ZnJlcSA6aW5pdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZ2lzdGljKF9jaGFvc1BhcmFtLCBfZnJlcSwgX2luaXQpOz4KCX0=",
    sl.annotateFunction(function (_chaosParam, _freq, _init) {
      /* Primitive */
      return sc.Logistic(_chaosParam, _freq, _init);
    }, ["chaosParam", "freq", "init"]),
  ], [
    ["lorenzL"],
    ["freq", "s", "r", "b", "h", "xi", "yi", "zi"],
    "eyA6ZnJlcSA6cyA6ciA6YiA6aCA6eGkgOnlpIDp6aSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvcmVuekwoX2ZyZXEsIF9zLCBfciwgX2IsIF9oLCBfeGksIF95aSwgX3ppKTs+Cgl9",
    sl.annotateFunction(function (_freq, _s, _r, _b, _h, _xi, _yi, _zi) {
      /* Primitive */
      return sc.LorenzL(_freq, _s, _r, _b, _h, _xi, _yi, _zi);
    }, ["freq", "s", "r", "b", "h", "xi", "yi", "zi"]),
  ], [
    ["maxLocalBufs"],
    ["count"],
    "eyA6Y291bnQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYXhMb2NhbEJ1ZnMoX2NvdW50KTs+Cgl9",
    sl.annotateFunction(function (_count) {
      /* Primitive */
      return sc.MaxLocalBufs(_count);
    }, ["count"]),
  ], [
    ["mouseButton"],
    ["minval", "maxval", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlQnV0dG9uKF9taW52YWwsIF9tYXh2YWwsIF9sYWcpOz4KCX0=",
    sl.annotateFunction(function (_minval, _maxval, _lag) {
      /* Primitive */
      return sc.MouseButton(_minval, _maxval, _lag);
    }, ["minval", "maxval", "lag"]),
  ], [
    ["mouseX"],
    ["minval", "maxval", "warp", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOndhcnAgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlWChfbWludmFsLCBfbWF4dmFsLCBfd2FycCwgX2xhZyk7PgoJfQ==",
    sl.annotateFunction(function (_minval, _maxval, _warp, _lag) {
      /* Primitive */
      return sc.MouseX(_minval, _maxval, _warp, _lag);
    }, ["minval", "maxval", "warp", "lag"]),
  ], [
    ["mouseY"],
    ["minval", "maxval", "warp", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOndhcnAgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlWShfbWludmFsLCBfbWF4dmFsLCBfd2FycCwgX2xhZyk7PgoJfQ==",
    sl.annotateFunction(function (_minval, _maxval, _warp, _lag) {
      /* Primitive */
      return sc.MouseY(_minval, _maxval, _warp, _lag);
    }, ["minval", "maxval", "warp", "lag"]),
  ], [
    ["multiplexer"],
    ["selector", "inputList"],
    "eyA6c2VsZWN0b3IgOmlucHV0TGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk11bHRpcGxleGVyKF9zZWxlY3RvciwgX2lucHV0TGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_selector, _inputList) {
      /* Primitive */
      return sc.Multiplexer(_selector, _inputList);
    }, ["selector", "inputList"]),
  ], [
    ["nRand"],
    ["lo", "hi", "n"],
    "eyA6bG8gOmhpIDpuIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTlJhbmQoX2xvLCBfaGksIF9uKTs+Cgl9",
    sl.annotateFunction(function (_lo, _hi, _n) {
      /* Primitive */
      return sc.NRand(_lo, _hi, _n);
    }, ["lo", "hi", "n"]),
  ], [
    ["offsetOut"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PZmZzZXRPdXQoX2J1cywgX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_bus, _channelsList) {
      /* Primitive */
      return sc.OffsetOut(_bus, _channelsList);
    }, ["bus", "channelsList"]),
  ], [
    ["osc"],
    ["bufnum", "freq", "phase"],
    "eyA6YnVmbnVtIDpmcmVxIDpwaGFzZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk9zYyhfYnVmbnVtLCBfZnJlcSwgX3BoYXNlKTs+Cgl9",
    sl.annotateFunction(function (_bufnum, _freq, _phase) {
      /* Primitive */
      return sc.Osc(_bufnum, _freq, _phase);
    }, ["bufnum", "freq", "phase"]),
  ], [
    ["out"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PdXQoX2J1cywgX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_bus, _channelsList) {
      /* Primitive */
      return sc.Out(_bus, _channelsList);
    }, ["bus", "channelsList"]),
  ], [
    ["phasor"],
    ["trig", "rate", "start", "end", "resetPos"],
    "eyA6dHJpZyA6cmF0ZSA6c3RhcnQgOmVuZCA6cmVzZXRQb3MgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaGFzb3IoX3RyaWcsIF9yYXRlLCBfc3RhcnQsIF9lbmQsIF9yZXNldFBvcyk7PgoJfQ==",
    sl.annotateFunction(function (_trig, _rate, _start, _end, _resetPos) {
      /* Primitive */
      return sc.Phasor(_trig, _rate, _start, _end, _resetPos);
    }, ["trig", "rate", "start", "end", "resetPos"]),
  ], [
    ["pulse"],
    ["freq", "width"],
    "eyA6ZnJlcSA6d2lkdGggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QdWxzZShfZnJlcSwgX3dpZHRoKTs+Cgl9",
    sl.annotateFunction(function (_freq, _width) {
      /* Primitive */
      return sc.Pulse(_freq, _width);
    }, ["freq", "width"]),
  ], [
    ["pulseCount"],
    ["trig", "reset"],
    "eyA6dHJpZyA6cmVzZXQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QdWxzZUNvdW50KF90cmlnLCBfcmVzZXQpOz4KCX0=",
    sl.annotateFunction(function (_trig, _reset) {
      /* Primitive */
      return sc.PulseCount(_trig, _reset);
    }, ["trig", "reset"]),
  ], [
    ["pulseDivider"],
    ["trig", "div", "start"],
    "eyA6dHJpZyA6ZGl2IDpzdGFydCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlB1bHNlRGl2aWRlcihfdHJpZywgX2RpdiwgX3N0YXJ0KTs+Cgl9",
    sl.annotateFunction(function (_trig, _div, _start) {
      /* Primitive */
      return sc.PulseDivider(_trig, _div, _start);
    }, ["trig", "div", "start"]),
  ], [
    ["pvBinScramble"],
    ["buffer", "wipe", "width", "trig"],
    "eyA6YnVmZmVyIDp3aXBlIDp3aWR0aCA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlB2QmluU2NyYW1ibGUoX2J1ZmZlciwgX3dpcGUsIF93aWR0aCwgX3RyaWcpOz4KCX0=",
    sl.annotateFunction(function (_buffer, _wipe, _width, _trig) {
      /* Primitive */
      return sc.PvBinScramble(_buffer, _wipe, _width, _trig);
    }, ["buffer", "wipe", "width", "trig"]),
  ], [
    ["pvDiffuser"],
    ["buffer", "trig"],
    "eyA6YnVmZmVyIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUHZEaWZmdXNlcihfYnVmZmVyLCBfdHJpZyk7PgoJfQ==",
    sl.annotateFunction(function (_buffer, _trig) {
      /* Primitive */
      return sc.PvDiffuser(_buffer, _trig);
    }, ["buffer", "trig"]),
  ], [
    ["pvRandComb"],
    ["buffer", "wipe", "trig"],
    "eyA6YnVmZmVyIDp3aXBlIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUHZSYW5kQ29tYihfYnVmZmVyLCBfd2lwZSwgX3RyaWcpOz4KCX0=",
    sl.annotateFunction(function (_buffer, _wipe, _trig) {
      /* Primitive */
      return sc.PvRandComb(_buffer, _wipe, _trig);
    }, ["buffer", "wipe", "trig"]),
  ], [
    ["quadC"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkQyhfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _xi) {
      /* Primitive */
      return sc.QuadC(_freq, _a, _b, _c, _xi);
    }, ["freq", "a", "b", "c", "xi"]),
  ], [
    ["quadL"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkTChfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _xi) {
      /* Primitive */
      return sc.QuadL(_freq, _a, _b, _c, _xi);
    }, ["freq", "a", "b", "c", "xi"]),
  ], [
    ["quadN"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkTihfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    sl.annotateFunction(function (_freq, _a, _b, _c, _xi) {
      /* Primitive */
      return sc.QuadN(_freq, _a, _b, _c, _xi);
    }, ["freq", "a", "b", "c", "xi"]),
  ], [
    ["rand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmFuZChfbG8sIF9oaSk7PgoJfQ==",
    sl.annotateFunction(function (_lo, _hi) {
      /* Primitive */
      return sc.Rand(_lo, _hi);
    }, ["lo", "hi"]),
  ], [
    ["recordBuf"],
    [
      "bufnum",
      "offset",
      "recLevel",
      "preLevel",
      "run",
      "loop",
      "trigger",
      "doneAction",
      "inputList",
    ],
    "eyA6YnVmbnVtIDpvZmZzZXQgOnJlY0xldmVsIDpwcmVMZXZlbCA6cnVuIDpsb29wIDp0cmlnZ2VyIDpkb25lQWN0aW9uIDppbnB1dExpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SZWNvcmRCdWYoX2J1Zm51bSwgX29mZnNldCwgX3JlY0xldmVsLCBfcHJlTGV2ZWwsIF9ydW4sIF9sb29wLCBfdHJpZ2dlciwgX2RvbmVBY3Rpb24sIF9pbnB1dExpc3QpOz4KCX0=",
    sl.annotateFunction(
      function (
        _bufnum,
        _offset,
        _recLevel,
        _preLevel,
        _run,
        _loop,
        _trigger,
        _doneAction,
        _inputList,
      ) {
        /* Primitive */
        return sc.RecordBuf(
          _bufnum,
          _offset,
          _recLevel,
          _preLevel,
          _run,
          _loop,
          _trigger,
          _doneAction,
          _inputList,
        );
      },
      [
        "bufnum",
        "offset",
        "recLevel",
        "preLevel",
        "run",
        "loop",
        "trigger",
        "doneAction",
        "inputList",
      ],
    ),
  ], [
    ["replaceOut"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SZXBsYWNlT3V0KF9idXMsIF9jaGFubmVsc0xpc3QpOz4KCX0=",
    sl.annotateFunction(function (_bus, _channelsList) {
      /* Primitive */
      return sc.ReplaceOut(_bus, _channelsList);
    }, ["bus", "channelsList"]),
  ], [
    ["rotate2"],
    ["x", "y", "pos"],
    "eyA6eCA6eSA6cG9zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUm90YXRlMihfeCwgX3ksIF9wb3MpOz4KCX0=",
    sl.annotateFunction(function (_x, _y, _pos) {
      /* Primitive */
      return sc.Rotate2(_x, _y, _pos);
    }, ["x", "y", "pos"]),
  ], [
    ["samplerIndex"],
    ["bufNum", "size", "mnn"],
    "eyA6YnVmTnVtIDpzaXplIDptbm4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVySW5kZXgoX2J1Zk51bSwgX3NpemUsIF9tbm4pOz4KCX0=",
    sl.annotateFunction(function (_bufNum, _size, _mnn) {
      /* Primitive */
      return sc.SamplerIndex(_bufNum, _size, _mnn);
    }, ["bufNum", "size", "mnn"]),
  ], [
    ["saw"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNhdyhfZnJlcSk7PgoJfQ==",
    sl.annotateFunction(function (_freq) {
      /* Primitive */
      return sc.Saw(_freq);
    }, ["freq"]),
  ], [
    ["sawDpw"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2F3RHB3KF9mcmVxLCBfaXBoYXNlKTs+Cgl9",
    sl.annotateFunction(function (_freq, _iphase) {
      /* Primitive */
      return sc.SawDpw(_freq, _iphase);
    }, ["freq", "iphase"]),
  ], [
    ["selectT"],
    ["which", "array"],
    "eyA6d2hpY2ggOmFycmF5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2VsZWN0KF93aGljaCwgX2FycmF5KTs+Cgl9",
    sl.annotateFunction(function (_which, _array) {
      /* Primitive */
      return sc.Select(_which, _array);
    }, ["which", "array"]),
  ], [
    ["setBuf"],
    ["buf", "offset", "length", "array"],
    "eyA6YnVmIDpvZmZzZXQgOmxlbmd0aCA6YXJyYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TZXRCdWYoX2J1ZiwgX29mZnNldCwgX2xlbmd0aCwgX2FycmF5KTs+Cgl9",
    sl.annotateFunction(function (_buf, _offset, _length, _array) {
      /* Primitive */
      return sc.SetBuf(_buf, _offset, _length, _array);
    }, ["buf", "offset", "length", "array"]),
  ], [
    ["setResetFf"],
    ["trig", "reset"],
    "eyA6dHJpZyA6cmVzZXQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TZXRSZXNldEZmKF90cmlnLCBfcmVzZXQpOz4KCX0=",
    sl.annotateFunction(function (_trig, _reset) {
      /* Primitive */
      return sc.SetResetFf(_trig, _reset);
    }, ["trig", "reset"]),
  ], [
    ["sinOsc"],
    ["freq", "phase"],
    "eyA6ZnJlcSA6cGhhc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaW5Pc2MoX2ZyZXEsIF9waGFzZSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _phase) {
      /* Primitive */
      return sc.SinOsc(_freq, _phase);
    }, ["freq", "phase"]),
  ], [
    ["sinOscFb"],
    ["freq", "feedback"],
    "eyA6ZnJlcSA6ZmVlZGJhY2sgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaW5Pc2NGYihfZnJlcSwgX2ZlZWRiYWNrKTs+Cgl9",
    sl.annotateFunction(function (_freq, _feedback) {
      /* Primitive */
      return sc.SinOscFb(_freq, _feedback);
    }, ["freq", "feedback"]),
  ], [
    ["standardL"],
    ["freq", "k", "xi", "yi"],
    "eyA6ZnJlcSA6ayA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3RhbmRhcmRMKF9mcmVxLCBfaywgX3hpLCBfeWkpOz4KCX0=",
    sl.annotateFunction(function (_freq, _k, _xi, _yi) {
      /* Primitive */
      return sc.StandardL(_freq, _k, _xi, _yi);
    }, ["freq", "k", "xi", "yi"]),
  ], [
    ["standardN"],
    ["freq", "k", "xi", "yi"],
    "eyA6ZnJlcSA6ayA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3RhbmRhcmROKF9mcmVxLCBfaywgX3hpLCBfeWkpOz4KCX0=",
    sl.annotateFunction(function (_freq, _k, _xi, _yi) {
      /* Primitive */
      return sc.StandardN(_freq, _k, _xi, _yi);
    }, ["freq", "k", "xi", "yi"]),
  ], [
    ["stepper"],
    ["trig", "reset", "min", "max", "step", "resetval"],
    "eyA6dHJpZyA6cmVzZXQgOm1pbiA6bWF4IDpzdGVwIDpyZXNldHZhbCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN0ZXBwZXIoX3RyaWcsIF9yZXNldCwgX21pbiwgX21heCwgX3N0ZXAsIF9yZXNldHZhbCk7PgoJfQ==",
    sl.annotateFunction(function (_trig, _reset, _min, _max, _step, _resetval) {
      /* Primitive */
      return sc.Stepper(_trig, _reset, _min, _max, _step, _resetval);
    }, ["trig", "reset", "min", "max", "step", "resetval"]),
  ], [
    ["sweep"],
    ["trig", "rate"],
    "eyA6dHJpZyA6cmF0ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN3ZWVwKF90cmlnLCBfcmF0ZSk7PgoJfQ==",
    sl.annotateFunction(function (_trig, _rate) {
      /* Primitive */
      return sc.Sweep(_trig, _rate);
    }, ["trig", "rate"]),
  ], [
    ["syncSaw"],
    ["syncFreq", "sawFreq"],
    "eyA6c3luY0ZyZXEgOnNhd0ZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TeW5jU2F3KF9zeW5jRnJlcSwgX3Nhd0ZyZXEpOz4KCX0=",
    sl.annotateFunction(function (_syncFreq, _sawFreq) {
      /* Primitive */
      return sc.SyncSaw(_syncFreq, _sawFreq);
    }, ["syncFreq", "sawFreq"]),
  ], [
    ["tDuty"],
    ["dur", "reset", "level"],
    "eyA6ZHVyIDpyZXNldCA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5URHV0eShfZHVyLCBfcmVzZXQsIDAsIF9sZXZlbCwgMCk7PgoJfQ==",
    sl.annotateFunction(function (_dur, _reset, _level) {
      /* Primitive */
      return sc.TDuty(_dur, _reset, 0, _level, 0);
    }, ["dur", "reset", "level"]),
  ], [
    ["tExpRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVEV4cFJhbmQoX2xvLCBfaGksIF90cmlnKTs+Cgl9",
    sl.annotateFunction(function (_lo, _hi, _trig) {
      /* Primitive */
      return sc.TExpRand(_lo, _hi, _trig);
    }, ["lo", "hi", "trig"]),
  ], [
    ["tRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVFJhbmQoX2xvLCBfaGksIF90cmlnKTs+Cgl9",
    sl.annotateFunction(function (_lo, _hi, _trig) {
      /* Primitive */
      return sc.TRand(_lo, _hi, _trig);
    }, ["lo", "hi", "trig"]),
  ], [
    ["tiRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVGlSYW5kKF9sbywgX2hpLCBfdHJpZyk7PgoJfQ==",
    sl.annotateFunction(function (_lo, _hi, _trig) {
      /* Primitive */
      return sc.TiRand(_lo, _hi, _trig);
    }, ["lo", "hi", "trig"]),
  ], [
    ["timer"],
    ["trig"],
    "eyA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRpbWVyKF90cmlnKTs+Cgl9",
    sl.annotateFunction(function (_trig) {
      /* Primitive */
      return sc.Timer(_trig);
    }, ["trig"]),
  ], [
    ["toggleFf"],
    ["trig"],
    "eyA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRvZ2dsZUZmKF90cmlnKTs+Cgl9",
    sl.annotateFunction(function (_trig) {
      /* Primitive */
      return sc.ToggleFf(_trig);
    }, ["trig"]),
  ], [
    ["varSaw"],
    ["freq", "iphase", "width"],
    "eyA6ZnJlcSA6aXBoYXNlIDp3aWR0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlZhclNhdyhfZnJlcSwgX2lwaGFzZSwgX3dpZHRoKTs+Cgl9",
    sl.annotateFunction(function (_freq, _iphase, _width) {
      /* Primitive */
      return sc.VarSaw(_freq, _iphase, _width);
    }, ["freq", "iphase", "width"]),
  ], [
    ["vibrato"],
    [
      "freq",
      "rate",
      "depth",
      "delay",
      "onset",
      "rateVariation",
      "depthVariation",
      "iphase",
      "trig",
    ],
    "eyA6ZnJlcSA6cmF0ZSA6ZGVwdGggOmRlbGF5IDpvbnNldCA6cmF0ZVZhcmlhdGlvbiA6ZGVwdGhWYXJpYXRpb24gOmlwaGFzZSA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlZpYnJhdG8oX2ZyZXEsIF9yYXRlLCBfZGVwdGgsIF9kZWxheSwgX29uc2V0LCBfcmF0ZVZhcmlhdGlvbiwgX2RlcHRoVmFyaWF0aW9uLCBfaXBoYXNlLCBfdHJpZyk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _freq,
        _rate,
        _depth,
        _delay,
        _onset,
        _rateVariation,
        _depthVariation,
        _iphase,
        _trig,
      ) {
        /* Primitive */
        return sc.Vibrato(
          _freq,
          _rate,
          _depth,
          _delay,
          _onset,
          _rateVariation,
          _depthVariation,
          _iphase,
          _trig,
        );
      },
      [
        "freq",
        "rate",
        "depth",
        "delay",
        "onset",
        "rateVariation",
        "depthVariation",
        "iphase",
        "trig",
      ],
    ),
  ]],
);
_declareMethodList_3(["Float", "Fraction", "Integer", "List"], "UgenBindings", [
  [
    ["bufRd"],
    ["numChan", "bufnum", "phase", "loop", "interpolation"],
    "eyA6bnVtQ2hhbiA6YnVmbnVtIDpwaGFzZSA6bG9vcCA6aW50ZXJwb2xhdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJ1ZlJkKF9udW1DaGFuLCBfYnVmbnVtLCBfcGhhc2UsIF9sb29wLCBfaW50ZXJwb2xhdGlvbik7PgoJfQ==",
    sl.annotateFunction(
      function (_numChan, _bufnum, _phase, _loop, _interpolation) {
        /* Primitive */
        return sc.BufRd(_numChan, _bufnum, _phase, _loop, _interpolation);
      },
      ["numChan", "bufnum", "phase", "loop", "interpolation"],
    ),
  ],
  [
    ["busIn"],
    ["numChan", "bus"],
    "eyA6bnVtQ2hhbiA6YnVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSW4oX251bUNoYW4sIF9idXMpOz4KCX0=",
    sl.annotateFunction(function (_numChan, _bus) {
      /* Primitive */
      return sc.In(_numChan, _bus);
    }, ["numChan", "bus"]),
  ],
  [
    ["decodeB2"],
    ["numChan", "w", "x", "y", "orientation"],
    "eyA6bnVtQ2hhbiA6dyA6eCA6eSA6b3JpZW50YXRpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWNvZGVCMihfbnVtQ2hhbiwgX3csIF94LCBfeSwgX29yaWVudGF0aW9uKTs+Cgl9",
    sl.annotateFunction(function (_numChan, _w, _x, _y, _orientation) {
      /* Primitive */
      return sc.DecodeB2(_numChan, _w, _x, _y, _orientation);
    }, ["numChan", "w", "x", "y", "orientation"]),
  ],
  [
    ["demultiplexer"],
    ["numChannels", "input", "selector"],
    "eyA6bnVtQ2hhbm5lbHMgOmlucHV0IDpzZWxlY3RvciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlbXVsdGlwbGV4ZXIoX251bUNoYW5uZWxzLCBfaW5wdXQsIF9zZWxlY3Rvcik7PgoJfQ==",
    sl.annotateFunction(function (_numChannels, _input, _selector) {
      /* Primitive */
      return sc.Demultiplexer(_numChannels, _input, _selector);
    }, ["numChannels", "input", "selector"]),
  ],
  [
    ["grainBuf"],
    [
      "numChan",
      "trigger",
      "dur",
      "sndbuf",
      "rate",
      "pos",
      "interp",
      "pan",
      "envbufnum",
      "maxGrains",
    ],
    "eyA6bnVtQ2hhbiA6dHJpZ2dlciA6ZHVyIDpzbmRidWYgOnJhdGUgOnBvcyA6aW50ZXJwIDpwYW4gOmVudmJ1Zm51bSA6bWF4R3JhaW5zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR3JhaW5CdWYoX251bUNoYW4sIF90cmlnZ2VyLCBfZHVyLCBfc25kYnVmLCBfcmF0ZSwgX3BvcywgX2ludGVycCwgX3BhbiwgX2VudmJ1Zm51bSwgX21heEdyYWlucyk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _numChan,
        _trigger,
        _dur,
        _sndbuf,
        _rate,
        _pos,
        _interp,
        _pan,
        _envbufnum,
        _maxGrains,
      ) {
        /* Primitive */
        return sc.GrainBuf(
          _numChan,
          _trigger,
          _dur,
          _sndbuf,
          _rate,
          _pos,
          _interp,
          _pan,
          _envbufnum,
          _maxGrains,
        );
      },
      [
        "numChan",
        "trigger",
        "dur",
        "sndbuf",
        "rate",
        "pos",
        "interp",
        "pan",
        "envbufnum",
        "maxGrains",
      ],
    ),
  ],
  [
    ["grainFm"],
    [
      "numChan",
      "trigger",
      "dur",
      "carfreq",
      "modfreq",
      "index",
      "pan",
      "envbufnum",
      "maxGrains",
    ],
    "eyA6bnVtQ2hhbiA6dHJpZ2dlciA6ZHVyIDpjYXJmcmVxIDptb2RmcmVxIDppbmRleCA6cGFuIDplbnZidWZudW0gOm1heEdyYWlucyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkdyYWluRm0oX251bUNoYW4sIF90cmlnZ2VyLCBfZHVyLCBfY2FyZnJlcSwgX21vZGZyZXEsIF9pbmRleCwgX3BhbiwgX2VudmJ1Zm51bSwgX21heEdyYWlucyk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _numChan,
        _trigger,
        _dur,
        _carfreq,
        _modfreq,
        _index,
        _pan,
        _envbufnum,
        _maxGrains,
      ) {
        /* Primitive */
        return sc.GrainFm(
          _numChan,
          _trigger,
          _dur,
          _carfreq,
          _modfreq,
          _index,
          _pan,
          _envbufnum,
          _maxGrains,
        );
      },
      [
        "numChan",
        "trigger",
        "dur",
        "carfreq",
        "modfreq",
        "index",
        "pan",
        "envbufnum",
        "maxGrains",
      ],
    ),
  ],
  [
    ["grainSin"],
    ["numChan", "trigger", "dur", "freq", "pan", "envbufnum", "maxGrains"],
    "eyA6bnVtQ2hhbiA6dHJpZ2dlciA6ZHVyIDpmcmVxIDpwYW4gOmVudmJ1Zm51bSA6bWF4R3JhaW5zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR3JhaW5TaW4oX251bUNoYW4sIF90cmlnZ2VyLCBfZHVyLCBfZnJlcSwgX3BhbiwgX2VudmJ1Zm51bSwgX21heEdyYWlucyk7PgoJfQ==",
    sl.annotateFunction(
      function (_numChan, _trigger, _dur, _freq, _pan, _envbufnum, _maxGrains) {
        /* Primitive */
        return sc.GrainSin(
          _numChan,
          _trigger,
          _dur,
          _freq,
          _pan,
          _envbufnum,
          _maxGrains,
        );
      },
      ["numChan", "trigger", "dur", "freq", "pan", "envbufnum", "maxGrains"],
    ),
  ],
  [
    ["inFeedback"],
    ["numChan", "bus"],
    "eyA6bnVtQ2hhbiA6YnVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSW5GZWVkYmFjayhfbnVtQ2hhbiwgX2J1cyk7PgoJfQ==",
    sl.annotateFunction(function (_numChan, _bus) {
      /* Primitive */
      return sc.InFeedback(_numChan, _bus);
    }, ["numChan", "bus"]),
  ],
  [
    ["localBuf"],
    ["numChannels", "numFrames"],
    "eyA6bnVtQ2hhbm5lbHMgOm51bUZyYW1lcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvY2FsQnVmKF9udW1DaGFubmVscywgX251bUZyYW1lcyk7PgoJfQ==",
    sl.annotateFunction(function (_numChannels, _numFrames) {
      /* Primitive */
      return sc.LocalBuf(_numChannels, _numFrames);
    }, ["numChannels", "numFrames"]),
  ],
  [
    ["localIn"],
    ["numChan", "default"],
    "eyA6bnVtQ2hhbiA6ZGVmYXVsdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvY2FsSW4oX251bUNoYW4sIF9kZWZhdWx0KTs+Cgl9",
    sl.annotateFunction(function (_numChan, _default) {
      /* Primitive */
      return sc.LocalIn(_numChan, _default);
    }, ["numChan", "default"]),
  ],
  [
    ["panAz"],
    ["numChan", "in", "pos", "level", "width", "orientation"],
    "eyA6bnVtQ2hhbiA6aW4gOnBvcyA6bGV2ZWwgOndpZHRoIDpvcmllbnRhdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBhbkF6KF9udW1DaGFuLCBfaW4sIF9wb3MsIF9sZXZlbCwgX3dpZHRoLCBfb3JpZW50YXRpb24pOz4KCX0=",
    sl.annotateFunction(
      function (_numChan, _in, _pos, _level, _width, _orientation) {
        /* Primitive */
        return sc.PanAz(_numChan, _in, _pos, _level, _width, _orientation);
      },
      ["numChan", "in", "pos", "level", "width", "orientation"],
    ),
  ],
  [
    ["playBuf"],
    ["numChan", "bufnum", "rate", "trigger", "startPos", "loop", "doneAction"],
    "eyA6bnVtQ2hhbiA6YnVmbnVtIDpyYXRlIDp0cmlnZ2VyIDpzdGFydFBvcyA6bG9vcCA6ZG9uZUFjdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBsYXlCdWYoX251bUNoYW4sIF9idWZudW0sIF9yYXRlLCBfdHJpZ2dlciwgX3N0YXJ0UG9zLCBfbG9vcCwgX2RvbmVBY3Rpb24pOz4KCX0=",
    sl.annotateFunction(
      function (
        _numChan,
        _bufnum,
        _rate,
        _trigger,
        _startPos,
        _loop,
        _doneAction,
      ) {
        /* Primitive */
        return sc.PlayBuf(
          _numChan,
          _bufnum,
          _rate,
          _trigger,
          _startPos,
          _loop,
          _doneAction,
        );
      },
      [
        "numChan",
        "bufnum",
        "rate",
        "trigger",
        "startPos",
        "loop",
        "doneAction",
      ],
    ),
  ],
  [
    ["tGrains"],
    [
      "numChan",
      "trigger",
      "bufnum",
      "rate",
      "centerPos",
      "dur",
      "pan",
      "amp",
      "interp",
    ],
    "eyA6bnVtQ2hhbiA6dHJpZ2dlciA6YnVmbnVtIDpyYXRlIDpjZW50ZXJQb3MgOmR1ciA6cGFuIDphbXAgOmludGVycCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRHcmFpbnMoX251bUNoYW4sIF90cmlnZ2VyLCBfYnVmbnVtLCBfcmF0ZSwgX2NlbnRlclBvcywgX2R1ciwgX3BhbiwgX2FtcCwgX2ludGVycCk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _numChan,
        _trigger,
        _bufnum,
        _rate,
        _centerPos,
        _dur,
        _pan,
        _amp,
        _interp,
      ) {
        /* Primitive */
        return sc.TGrains(
          _numChan,
          _trigger,
          _bufnum,
          _rate,
          _centerPos,
          _dur,
          _pan,
          _amp,
          _interp,
        );
      },
      [
        "numChan",
        "trigger",
        "bufnum",
        "rate",
        "centerPos",
        "dur",
        "pan",
        "amp",
        "interp",
      ],
    ),
  ],
  [
    ["warp1"],
    [
      "numChan",
      "bufnum",
      "pointer",
      "freqScale",
      "windowSize",
      "envbufnum",
      "overlaps",
      "windowRandRatio",
      "interp",
    ],
    "eyA6bnVtQ2hhbiA6YnVmbnVtIDpwb2ludGVyIDpmcmVxU2NhbGUgOndpbmRvd1NpemUgOmVudmJ1Zm51bSA6b3ZlcmxhcHMgOndpbmRvd1JhbmRSYXRpbyA6aW50ZXJwIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuV2FycDEoX251bUNoYW4sIF9idWZudW0sIF9wb2ludGVyLCBfZnJlcVNjYWxlLCBfd2luZG93U2l6ZSwgX2VudmJ1Zm51bSwgX292ZXJsYXBzLCBfd2luZG93UmFuZFJhdGlvLCBfaW50ZXJwKTs+Cgl9",
    sl.annotateFunction(
      function (
        _numChan,
        _bufnum,
        _pointer,
        _freqScale,
        _windowSize,
        _envbufnum,
        _overlaps,
        _windowRandRatio,
        _interp,
      ) {
        /* Primitive */
        return sc.Warp1(
          _numChan,
          _bufnum,
          _pointer,
          _freqScale,
          _windowSize,
          _envbufnum,
          _overlaps,
          _windowRandRatio,
          _interp,
        );
      },
      [
        "numChan",
        "bufnum",
        "pointer",
        "freqScale",
        "windowSize",
        "envbufnum",
        "overlaps",
        "windowRandRatio",
        "interp",
      ],
    ),
  ],
]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["dswitch"],
  ["index", "list"],
  "eyA6aW5kZXggOmxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ec3dpdGNoKF9pbmRleCwgX2xpc3QpOz4KCX0=",
  sl.annotateFunction(function (_index, _list) {
    /* Primitive */
    return sc.Dswitch(_index, _list);
  }, ["index", "list"]),
], [
  ["dswitch1"],
  ["index", "list"],
  "eyA6aW5kZXggOmxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ec3dpdGNoMShfaW5kZXgsIF9saXN0KTs+Cgl9",
  sl.annotateFunction(function (_index, _list) {
    /* Primitive */
    return sc.Dswitch1(_index, _list);
  }, ["index", "list"]),
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["analogFoldOsc"],
    ["freq", "amp"],
    "eyA6ZnJlcSA6YW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW5hbG9nRm9sZE9zYyhfZnJlcSwgX2FtcCk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _amp) {
      /* Primitive */
      return sc.AnalogFoldOsc(_freq, _amp);
    }, ["freq", "amp"]),
  ], [
    ["bezier"],
    ["haltAfter", "dx", "freq", "phase", "param"],
    "eyA6aGFsdEFmdGVyIDpkeCA6ZnJlcSA6cGhhc2UgOnBhcmFtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQmV6aWVyKF9oYWx0QWZ0ZXIsIF9keCwgX2ZyZXEsIF9waGFzZSwgX3BhcmFtKTs+Cgl9",
    sl.annotateFunction(function (_haltAfter, _dx, _freq, _phase, _param) {
      /* Primitive */
      return sc.Bezier(_haltAfter, _dx, _freq, _phase, _param);
    }, ["haltAfter", "dx", "freq", "phase", "param"]),
  ], [
    ["crossoverDistortion"],
    ["in", "amp", "smooth"],
    "eyA6aW4gOmFtcCA6c21vb3RoIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ3Jvc3NvdmVyRGlzdG9ydGlvbihfaW4sIF9hbXAsIF9zbW9vdGgpOz4KCX0=",
    sl.annotateFunction(function (_in, _amp, _smooth) {
      /* Primitive */
      return sc.CrossoverDistortion(_in, _amp, _smooth);
    }, ["in", "amp", "smooth"]),
  ], [
    ["dfm1"],
    ["in", "freq", "res", "inputgain", "type", "noiselevel"],
    "eyA6aW4gOmZyZXEgOnJlcyA6aW5wdXRnYWluIDp0eXBlIDpub2lzZWxldmVsIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGZtMShfaW4sIF9mcmVxLCBfcmVzLCBfaW5wdXRnYWluLCBfdHlwZSwgX25vaXNlbGV2ZWwpOz4KCX0=",
    sl.annotateFunction(
      function (_in, _freq, _res, _inputgain, _type, _noiselevel) {
        /* Primitive */
        return sc.Dfm1(_in, _freq, _res, _inputgain, _type, _noiselevel);
      },
      ["in", "freq", "res", "inputgain", "type", "noiselevel"],
    ),
  ], [
    ["dustRange"],
    ["iotMin", "iotMax"],
    "eyA6aW90TWluIDppb3RNYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EdXN0UmFuZ2UoX2lvdE1pbiwgX2lvdE1heCk7PgoJfQ==",
    sl.annotateFunction(function (_iotMin, _iotMax) {
      /* Primitive */
      return sc.DustRange(_iotMin, _iotMax);
    }, ["iotMin", "iotMax"]),
  ], [
    ["dwgPluckedStiff"],
    ["freq", "amp", "gate", "pos", "c1", "c3", "inp", "release", "fB"],
    "eyA6ZnJlcSA6YW1wIDpnYXRlIDpwb3MgOmMxIDpjMyA6aW5wIDpyZWxlYXNlIDpmQiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR3Z1BsdWNrZWRTdGlmZihfZnJlcSwgX2FtcCwgX2dhdGUsIF9wb3MsIF9jMSwgX2MzLCBfaW5wLCBfcmVsZWFzZSwgX2ZCKTs+Cgl9",
    sl.annotateFunction(
      function (_freq, _amp, _gate, _pos, _c1, _c3, _inp, _release, _fB) {
        /* Primitive */
        return sc.DwgPluckedStiff(
          _freq,
          _amp,
          _gate,
          _pos,
          _c1,
          _c3,
          _inp,
          _release,
          _fB,
        );
      },
      ["freq", "amp", "gate", "pos", "c1", "c3", "inp", "release", "fB"],
    ),
  ], [
    ["dx7"],
    ["bufnum", "on", "off", "data", "vc", "mnn", "vel", "pw", "mw", "bc", "fc"],
    "eyA6YnVmbnVtIDpvbiA6b2ZmIDpkYXRhIDp2YyA6bW5uIDp2ZWwgOnB3IDptdyA6YmMgOmZjIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRHg3KF9idWZudW0sIF9vbiwgX29mZiwgX2RhdGEsIF92YywgX21ubiwgX3ZlbCwgX3B3LCBfbXcsIF9iYywgX2ZjKTs+Cgl9",
    sl.annotateFunction(
      function (
        _bufnum,
        _on,
        _off,
        _data,
        _vc,
        _mnn,
        _vel,
        _pw,
        _mw,
        _bc,
        _fc,
      ) {
        /* Primitive */
        return sc.Dx7(
          _bufnum,
          _on,
          _off,
          _data,
          _vc,
          _mnn,
          _vel,
          _pw,
          _mw,
          _bc,
          _fc,
        );
      },
      [
        "bufnum",
        "on",
        "off",
        "data",
        "vc",
        "mnn",
        "vel",
        "pw",
        "mw",
        "bc",
        "fc",
      ],
    ),
  ], [
    ["dx7Env"],
    ["gate", "data", "r1", "r2", "r3", "r4", "l1", "l2", "l3", "l4", "ol"],
    "eyA6Z2F0ZSA6ZGF0YSA6cjEgOnIyIDpyMyA6cjQgOmwxIDpsMiA6bDMgOmw0IDpvbCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR4N0VudihfZ2F0ZSwgX2RhdGEsIF9yMSwgX3IyLCBfcjMsIF9yNCwgX2wxLCBfbDIsIF9sMywgX2w0LCBfb2wpOz4KCX0=",
    sl.annotateFunction(
      function (_gate, _data, _r1, _r2, _r3, _r4, _l1, _l2, _l3, _l4, _ol) {
        /* Primitive */
        return sc.Dx7Env(
          _gate,
          _data,
          _r1,
          _r2,
          _r3,
          _r4,
          _l1,
          _l2,
          _l3,
          _l4,
          _ol,
        );
      },
      ["gate", "data", "r1", "r2", "r3", "r4", "l1", "l2", "l3", "l4", "ol"],
    ),
  ], [
    ["expRandN"],
    ["numChan", "lo", "hi"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRXhwUmFuZE4oX251bUNoYW4sIF9sbywgX2hpKTs+Cgl9",
    sl.annotateFunction(function (_numChan, _lo, _hi) {
      /* Primitive */
      return sc.ExpRandN(_numChan, _lo, _hi);
    }, ["numChan", "lo", "hi"]),
  ], [
    ["fm7"],
    ["ctlMatrix", "modMatrix"],
    "eyA6Y3RsTWF0cml4IDptb2RNYXRyaXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GbTcoX2N0bE1hdHJpeCwgX21vZE1hdHJpeCk7PgoJfQ==",
    sl.annotateFunction(function (_ctlMatrix, _modMatrix) {
      /* Primitive */
      return sc.Fm7(_ctlMatrix, _modMatrix);
    }, ["ctlMatrix", "modMatrix"]),
  ], [
    ["freezer"],
    [
      "bufnum",
      "left",
      "right",
      "gain",
      "increment",
      "incrementOffset",
      "incrementRandom",
      "rightRandom",
      "syncPhaseTrigger",
      "randomizePhaseTrigger",
      "numberOfLoops",
    ],
    "eyA6YnVmbnVtIDpsZWZ0IDpyaWdodCA6Z2FpbiA6aW5jcmVtZW50IDppbmNyZW1lbnRPZmZzZXQgOmluY3JlbWVudFJhbmRvbSA6cmlnaHRSYW5kb20gOnN5bmNQaGFzZVRyaWdnZXIgOnJhbmRvbWl6ZVBoYXNlVHJpZ2dlciA6bnVtYmVyT2ZMb29wcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZyZWV6ZXIoX2J1Zm51bSwgX2xlZnQsIF9yaWdodCwgX2dhaW4sIF9pbmNyZW1lbnQsIF9pbmNyZW1lbnRPZmZzZXQsIF9pbmNyZW1lbnRSYW5kb20sIF9yaWdodFJhbmRvbSwgX3N5bmNQaGFzZVRyaWdnZXIsIF9yYW5kb21pemVQaGFzZVRyaWdnZXIsIF9udW1iZXJPZkxvb3BzKTs+Cgl9",
    sl.annotateFunction(
      function (
        _bufnum,
        _left,
        _right,
        _gain,
        _increment,
        _incrementOffset,
        _incrementRandom,
        _rightRandom,
        _syncPhaseTrigger,
        _randomizePhaseTrigger,
        _numberOfLoops,
      ) {
        /* Primitive */
        return sc.Freezer(
          _bufnum,
          _left,
          _right,
          _gain,
          _increment,
          _incrementOffset,
          _incrementRandom,
          _rightRandom,
          _syncPhaseTrigger,
          _randomizePhaseTrigger,
          _numberOfLoops,
        );
      },
      [
        "bufnum",
        "left",
        "right",
        "gain",
        "increment",
        "incrementOffset",
        "incrementRandom",
        "rightRandom",
        "syncPhaseTrigger",
        "randomizePhaseTrigger",
        "numberOfLoops",
      ],
    ),
  ], [
    ["friction"],
    ["in", "friction", "spring", "damp", "mass", "beltmass"],
    "eyA6aW4gOmZyaWN0aW9uIDpzcHJpbmcgOmRhbXAgOm1hc3MgOmJlbHRtYXNzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJpY3Rpb24oX2luLCBfZnJpY3Rpb24sIF9zcHJpbmcsIF9kYW1wLCBfbWFzcywgX2JlbHRtYXNzKTs+Cgl9",
    sl.annotateFunction(
      function (_in, _friction, _spring, _damp, _mass, _beltmass) {
        /* Primitive */
        return sc.Friction(_in, _friction, _spring, _damp, _mass, _beltmass);
      },
      ["in", "friction", "spring", "damp", "mass", "beltmass"],
    ),
  ], [
    ["greyholeRaw"],
    [
      "in1",
      "in2",
      "damping",
      "delaytime",
      "diffusion",
      "feedback",
      "moddepth",
      "modfreq",
      "size",
    ],
    "eyA6aW4xIDppbjIgOmRhbXBpbmcgOmRlbGF5dGltZSA6ZGlmZnVzaW9uIDpmZWVkYmFjayA6bW9kZGVwdGggOm1vZGZyZXEgOnNpemUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HcmV5aG9sZVJhdyhfaW4xLCBfaW4yLCBfZGFtcGluZywgX2RlbGF5dGltZSwgX2RpZmZ1c2lvbiwgX2ZlZWRiYWNrLCBfbW9kZGVwdGgsIF9tb2RmcmVxLCBfc2l6ZSk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _in1,
        _in2,
        _damping,
        _delaytime,
        _diffusion,
        _feedback,
        _moddepth,
        _modfreq,
        _size,
      ) {
        /* Primitive */
        return sc.GreyholeRaw(
          _in1,
          _in2,
          _damping,
          _delaytime,
          _diffusion,
          _feedback,
          _moddepth,
          _modfreq,
          _size,
        );
      },
      [
        "in1",
        "in2",
        "damping",
        "delaytime",
        "diffusion",
        "feedback",
        "moddepth",
        "modfreq",
        "size",
      ],
    ),
  ], [
    ["lfBrownNoise1"],
    ["freq", "dev", "dist"],
    "eyA6ZnJlcSA6ZGV2IDpkaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZCcm93bk5vaXNlMShfZnJlcSwgX2RldiwgX2Rpc3QpOz4KCX0=",
    sl.annotateFunction(function (_freq, _dev, _dist) {
      /* Primitive */
      return sc.LfBrownNoise1(_freq, _dev, _dist);
    }, ["freq", "dev", "dist"]),
  ], [
    ["linRandN"],
    ["numChan", "lo", "hi", "minmax"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIDptaW5tYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5SYW5kTihfbnVtQ2hhbiwgX2xvLCBfaGksIF9taW5tYXgpOz4KCX0=",
    sl.annotateFunction(function (_numChan, _lo, _hi, _minmax) {
      /* Primitive */
      return sc.LinRandN(_numChan, _lo, _hi, _minmax);
    }, ["numChan", "lo", "hi", "minmax"]),
  ], [
    ["membraneCircle"],
    ["excitation", "tension", "loss"],
    "eyA6ZXhjaXRhdGlvbiA6dGVuc2lvbiA6bG9zcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1lbWJyYW5lQ2lyY2xlKF9leGNpdGF0aW9uLCBfdGVuc2lvbiwgX2xvc3MpOz4KCX0=",
    sl.annotateFunction(function (_excitation, _tension, _loss) {
      /* Primitive */
      return sc.MembraneCircle(_excitation, _tension, _loss);
    }, ["excitation", "tension", "loss"]),
  ], [
    ["miBraids"],
    [
      "pitch",
      "timbre",
      "color",
      "model",
      "trig",
      "resamp",
      "decim",
      "bits",
      "ws",
    ],
    "eyA6cGl0Y2ggOnRpbWJyZSA6Y29sb3IgOm1vZGVsIDp0cmlnIDpyZXNhbXAgOmRlY2ltIDpiaXRzIDp3cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pQnJhaWRzKF9waXRjaCwgX3RpbWJyZSwgX2NvbG9yLCBfbW9kZWwsIF90cmlnLCBfcmVzYW1wLCBfZGVjaW0sIF9iaXRzLCBfd3MpOz4KCX0=",
    sl.annotateFunction(
      function (
        _pitch,
        _timbre,
        _color,
        _model,
        _trig,
        _resamp,
        _decim,
        _bits,
        _ws,
      ) {
        /* Primitive */
        return sc.MiBraids(
          _pitch,
          _timbre,
          _color,
          _model,
          _trig,
          _resamp,
          _decim,
          _bits,
          _ws,
        );
      },
      [
        "pitch",
        "timbre",
        "color",
        "model",
        "trig",
        "resamp",
        "decim",
        "bits",
        "ws",
      ],
    ),
  ], [
    ["miClouds"],
    [
      "pit",
      "pos",
      "size",
      "dens",
      "tex",
      "drywet",
      "inGain",
      "spread",
      "rvb",
      "fb",
      "freeze",
      "mode",
      "lofi",
      "trig",
      "inputList",
    ],
    "eyA6cGl0IDpwb3MgOnNpemUgOmRlbnMgOnRleCA6ZHJ5d2V0IDppbkdhaW4gOnNwcmVhZCA6cnZiIDpmYiA6ZnJlZXplIDptb2RlIDpsb2ZpIDp0cmlnIDppbnB1dExpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NaUNsb3VkcyhfcGl0LCBfcG9zLCBfc2l6ZSwgX2RlbnMsIF90ZXgsIF9kcnl3ZXQsIF9pbkdhaW4sIF9zcHJlYWQsIF9ydmIsIF9mYiwgX2ZyZWV6ZSwgX21vZGUsIF9sb2ZpLCBfdHJpZywgX2lucHV0TGlzdCk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _pit,
        _pos,
        _size,
        _dens,
        _tex,
        _drywet,
        _inGain,
        _spread,
        _rvb,
        _fb,
        _freeze,
        _mode,
        _lofi,
        _trig,
        _inputList,
      ) {
        /* Primitive */
        return sc.MiClouds(
          _pit,
          _pos,
          _size,
          _dens,
          _tex,
          _drywet,
          _inGain,
          _spread,
          _rvb,
          _fb,
          _freeze,
          _mode,
          _lofi,
          _trig,
          _inputList,
        );
      },
      [
        "pit",
        "pos",
        "size",
        "dens",
        "tex",
        "drywet",
        "inGain",
        "spread",
        "rvb",
        "fb",
        "freeze",
        "mode",
        "lofi",
        "trig",
        "inputList",
      ],
    ),
  ], [
    ["miRings"],
    [
      "in",
      "trig",
      "pit",
      "struct",
      "bright",
      "damp",
      "pos",
      "model",
      "poly",
      "internExciter",
      "easteregg",
      "bypass",
    ],
    "eyA6aW4gOnRyaWcgOnBpdCA6c3RydWN0IDpicmlnaHQgOmRhbXAgOnBvcyA6bW9kZWwgOnBvbHkgOmludGVybkV4Y2l0ZXIgOmVhc3RlcmVnZyA6YnlwYXNzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTWlSaW5ncyhfaW4sIF90cmlnLCBfcGl0LCBfc3RydWN0LCBfYnJpZ2h0LCBfZGFtcCwgX3BvcywgX21vZGVsLCBfcG9seSwgX2ludGVybkV4Y2l0ZXIsIF9lYXN0ZXJlZ2csIF9ieXBhc3MpOz4KCX0=",
    sl.annotateFunction(
      function (
        _in,
        _trig,
        _pit,
        _struct,
        _bright,
        _damp,
        _pos,
        _model,
        _poly,
        _internExciter,
        _easteregg,
        _bypass,
      ) {
        /* Primitive */
        return sc.MiRings(
          _in,
          _trig,
          _pit,
          _struct,
          _bright,
          _damp,
          _pos,
          _model,
          _poly,
          _internExciter,
          _easteregg,
          _bypass,
        );
      },
      [
        "in",
        "trig",
        "pit",
        "struct",
        "bright",
        "damp",
        "pos",
        "model",
        "poly",
        "internExciter",
        "easteregg",
        "bypass",
      ],
    ),
  ], [
    ["moogLadder"],
    ["in", "ffreq", "res"],
    "eyA6aW4gOmZmcmVxIDpyZXMgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Nb29nTGFkZGVyKF9pbiwgX2ZmcmVxLCBfcmVzKTs+Cgl9",
    sl.annotateFunction(function (_in, _ffreq, _res) {
      /* Primitive */
      return sc.MoogLadder(_in, _ffreq, _res);
    }, ["in", "ffreq", "res"]),
  ], [
    ["obxdFilter"],
    ["in", "cutoff", "resonance", "multimode", "bandpass", "fourpole"],
    "eyA6aW4gOmN1dG9mZiA6cmVzb25hbmNlIDptdWx0aW1vZGUgOmJhbmRwYXNzIDpmb3VycG9sZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk9ieGRGaWx0ZXIoX2luLCBfY3V0b2ZmLCBfcmVzb25hbmNlLCBfbXVsdGltb2RlLCBfYmFuZHBhc3MsIF9mb3VycG9sZSk7PgoJfQ==",
    sl.annotateFunction(
      function (_in, _cutoff, _resonance, _multimode, _bandpass, _fourpole) {
        /* Primitive */
        return sc.ObxdFilter(
          _in,
          _cutoff,
          _resonance,
          _multimode,
          _bandpass,
          _fourpole,
        );
      },
      ["in", "cutoff", "resonance", "multimode", "bandpass", "fourpole"],
    ),
  ], [
    ["perlin3"],
    ["x", "y", "z"],
    "eyA6eCA6eSA6eiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBlcmxpbjMoX3gsIF95LCBfeik7PgoJfQ==",
    sl.annotateFunction(function (_x, _y, _z) {
      /* Primitive */
      return sc.Perlin3(_x, _y, _z);
    }, ["x", "y", "z"]),
  ], [
    ["randN"],
    ["numChan", "lo", "hi"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmFuZE4oX251bUNoYW4sIF9sbywgX2hpKTs+Cgl9",
    sl.annotateFunction(function (_numChan, _lo, _hi) {
      /* Primitive */
      return sc.RandN(_numChan, _lo, _hi);
    }, ["numChan", "lo", "hi"]),
  ], [
    ["rcd"],
    [
      "clock",
      "rotate",
      "reset",
      "div",
      "spread",
      "auto",
      "len",
      "down",
      "gates",
    ],
    "eyA6Y2xvY2sgOnJvdGF0ZSA6cmVzZXQgOmRpdiA6c3ByZWFkIDphdXRvIDpsZW4gOmRvd24gOmdhdGVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmNkKF9jbG9jaywgX3JvdGF0ZSwgX3Jlc2V0LCBfZGl2LCBfc3ByZWFkLCBfYXV0bywgX2xlbiwgX2Rvd24sIF9nYXRlcyk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _clock,
        _rotate,
        _reset,
        _div,
        _spread,
        _auto,
        _len,
        _down,
        _gates,
      ) {
        /* Primitive */
        return sc.Rcd(
          _clock,
          _rotate,
          _reset,
          _div,
          _spread,
          _auto,
          _len,
          _down,
          _gates,
        );
      },
      [
        "clock",
        "rotate",
        "reset",
        "div",
        "spread",
        "auto",
        "len",
        "down",
        "gates",
      ],
    ),
  ], [
    ["scm"],
    ["clock", "bpm", "rotate", "slip", "shuffle", "skip", "pw"],
    "eyA6Y2xvY2sgOmJwbSA6cm90YXRlIDpzbGlwIDpzaHVmZmxlIDpza2lwIDpwdyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNjbShfY2xvY2ssIF9icG0sIF9yb3RhdGUsIF9zbGlwLCBfc2h1ZmZsZSwgX3NraXAsIF9wdyk7PgoJfQ==",
    sl.annotateFunction(
      function (_clock, _bpm, _rotate, _slip, _shuffle, _skip, _pw) {
        /* Primitive */
        return sc.Scm(_clock, _bpm, _rotate, _slip, _shuffle, _skip, _pw);
      },
      ["clock", "bpm", "rotate", "slip", "shuffle", "skip", "pw"],
    ),
  ], [
    ["shufflerB"],
    [
      "bufnum",
      "readLocationMinima",
      "readLocationMaxima",
      "readIncrementMinima",
      "readIncrementMaxima",
      "durationMinima",
      "durationMaxima",
      "envelopeAmplitudeMinima",
      "envelopeAmplitudeMaxima",
      "envelopeShapeMinima",
      "envelopeShapeMaxima",
      "envelopeSkewMinima",
      "envelopeSkewMaxima",
      "stereoLocationMinima",
      "stereoLocationMaxima",
      "interOffsetTimeMinima",
      "interOffsetTimeMaxima",
      "ftableReadLocationIncrement",
      "readIncrementQuanta",
      "interOffsetTimeQuanta",
    ],
    "eyA6YnVmbnVtIDpyZWFkTG9jYXRpb25NaW5pbWEgOnJlYWRMb2NhdGlvbk1heGltYSA6cmVhZEluY3JlbWVudE1pbmltYSA6cmVhZEluY3JlbWVudE1heGltYSA6ZHVyYXRpb25NaW5pbWEgOmR1cmF0aW9uTWF4aW1hIDplbnZlbG9wZUFtcGxpdHVkZU1pbmltYSA6ZW52ZWxvcGVBbXBsaXR1ZGVNYXhpbWEgOmVudmVsb3BlU2hhcGVNaW5pbWEgOmVudmVsb3BlU2hhcGVNYXhpbWEgOmVudmVsb3BlU2tld01pbmltYSA6ZW52ZWxvcGVTa2V3TWF4aW1hIDpzdGVyZW9Mb2NhdGlvbk1pbmltYSA6c3RlcmVvTG9jYXRpb25NYXhpbWEgOmludGVyT2Zmc2V0VGltZU1pbmltYSA6aW50ZXJPZmZzZXRUaW1lTWF4aW1hIDpmdGFibGVSZWFkTG9jYXRpb25JbmNyZW1lbnQgOnJlYWRJbmNyZW1lbnRRdWFudGEgOmludGVyT2Zmc2V0VGltZVF1YW50YSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNodWZmbGVyQihfYnVmbnVtLCBfcmVhZExvY2F0aW9uTWluaW1hLCBfcmVhZExvY2F0aW9uTWF4aW1hLCBfcmVhZEluY3JlbWVudE1pbmltYSwgX3JlYWRJbmNyZW1lbnRNYXhpbWEsIF9kdXJhdGlvbk1pbmltYSwgX2R1cmF0aW9uTWF4aW1hLCBfZW52ZWxvcGVBbXBsaXR1ZGVNaW5pbWEsIF9lbnZlbG9wZUFtcGxpdHVkZU1heGltYSwgX2VudmVsb3BlU2hhcGVNaW5pbWEsIF9lbnZlbG9wZVNoYXBlTWF4aW1hLCBfZW52ZWxvcGVTa2V3TWluaW1hLCBfZW52ZWxvcGVTa2V3TWF4aW1hLCBfc3RlcmVvTG9jYXRpb25NaW5pbWEsIF9zdGVyZW9Mb2NhdGlvbk1heGltYSwgX2ludGVyT2Zmc2V0VGltZU1pbmltYSwgX2ludGVyT2Zmc2V0VGltZU1heGltYSwgX2Z0YWJsZVJlYWRMb2NhdGlvbkluY3JlbWVudCwgX3JlYWRJbmNyZW1lbnRRdWFudGEsIF9pbnRlck9mZnNldFRpbWVRdWFudGEpOz4KCX0=",
    sl.annotateFunction(
      function (
        _bufnum,
        _readLocationMinima,
        _readLocationMaxima,
        _readIncrementMinima,
        _readIncrementMaxima,
        _durationMinima,
        _durationMaxima,
        _envelopeAmplitudeMinima,
        _envelopeAmplitudeMaxima,
        _envelopeShapeMinima,
        _envelopeShapeMaxima,
        _envelopeSkewMinima,
        _envelopeSkewMaxima,
        _stereoLocationMinima,
        _stereoLocationMaxima,
        _interOffsetTimeMinima,
        _interOffsetTimeMaxima,
        _ftableReadLocationIncrement,
        _readIncrementQuanta,
        _interOffsetTimeQuanta,
      ) {
        /* Primitive */
        return sc.ShufflerB(
          _bufnum,
          _readLocationMinima,
          _readLocationMaxima,
          _readIncrementMinima,
          _readIncrementMaxima,
          _durationMinima,
          _durationMaxima,
          _envelopeAmplitudeMinima,
          _envelopeAmplitudeMaxima,
          _envelopeShapeMinima,
          _envelopeShapeMaxima,
          _envelopeSkewMinima,
          _envelopeSkewMaxima,
          _stereoLocationMinima,
          _stereoLocationMaxima,
          _interOffsetTimeMinima,
          _interOffsetTimeMaxima,
          _ftableReadLocationIncrement,
          _readIncrementQuanta,
          _interOffsetTimeQuanta,
        );
      },
      [
        "bufnum",
        "readLocationMinima",
        "readLocationMaxima",
        "readIncrementMinima",
        "readIncrementMaxima",
        "durationMinima",
        "durationMaxima",
        "envelopeAmplitudeMinima",
        "envelopeAmplitudeMaxima",
        "envelopeShapeMinima",
        "envelopeShapeMaxima",
        "envelopeSkewMinima",
        "envelopeSkewMaxima",
        "stereoLocationMinima",
        "stereoLocationMaxima",
        "interOffsetTimeMinima",
        "interOffsetTimeMaxima",
        "ftableReadLocationIncrement",
        "readIncrementQuanta",
        "interOffsetTimeQuanta",
      ],
    ),
  ], [
    ["sinGrain"],
    ["trigger", "dur", "freq"],
    "eyA6dHJpZ2dlciA6ZHVyIDpmcmVxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2luR3JhaW4oX3RyaWdnZXIsIF9kdXIsIF9mcmVxKTs+Cgl9",
    sl.annotateFunction(function (_trigger, _dur, _freq) {
      /* Primitive */
      return sc.SinGrain(_trigger, _dur, _freq);
    }, ["trigger", "dur", "freq"]),
  ], [
    ["svf"],
    [
      "signal",
      "cutoff",
      "res",
      "lowpass",
      "bandpass",
      "highpass",
      "notch",
      "peak",
    ],
    "eyA6c2lnbmFsIDpjdXRvZmYgOnJlcyA6bG93cGFzcyA6YmFuZHBhc3MgOmhpZ2hwYXNzIDpub3RjaCA6cGVhayB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN2Zihfc2lnbmFsLCBfY3V0b2ZmLCBfcmVzLCBfbG93cGFzcywgX2JhbmRwYXNzLCBfaGlnaHBhc3MsIF9ub3RjaCwgX3BlYWspOz4KCX0=",
    sl.annotateFunction(
      function (
        _signal,
        _cutoff,
        _res,
        _lowpass,
        _bandpass,
        _highpass,
        _notch,
        _peak,
      ) {
        /* Primitive */
        return sc.Svf(
          _signal,
          _cutoff,
          _res,
          _lowpass,
          _bandpass,
          _highpass,
          _notch,
          _peak,
        );
      },
      [
        "signal",
        "cutoff",
        "res",
        "lowpass",
        "bandpass",
        "highpass",
        "notch",
        "peak",
      ],
    ),
  ], [
    ["svfBp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZCcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    sl.annotateFunction(function (_in, _freq, _q) {
      /* Primitive */
      return sc.SvfBp(_in, _freq, _q);
    }, ["in", "freq", "q"]),
  ], [
    ["svfHp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZIcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    sl.annotateFunction(function (_in, _freq, _q) {
      /* Primitive */
      return sc.SvfHp(_in, _freq, _q);
    }, ["in", "freq", "q"]),
  ], [
    ["svfLp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZMcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    sl.annotateFunction(function (_in, _freq, _q) {
      /* Primitive */
      return sc.SvfLp(_in, _freq, _q);
    }, ["in", "freq", "q"]),
  ], [
    ["tLinRand"],
    ["lo", "hi", "minmax", "trigger"],
    "eyA6bG8gOmhpIDptaW5tYXggOnRyaWdnZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5UTGluUmFuZChfbG8sIF9oaSwgX21pbm1heCwgX3RyaWdnZXIpOz4KCX0=",
    sl.annotateFunction(function (_lo, _hi, _minmax, _trigger) {
      /* Primitive */
      return sc.TLinRand(_lo, _hi, _minmax, _trigger);
    }, ["lo", "hi", "minmax", "trigger"]),
  ], [
    ["tScramble"],
    ["trigger", "inputs"],
    "eyA6dHJpZ2dlciA6aW5wdXRzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVFNjcmFtYmxlKF90cmlnZ2VyLCBfaW5wdXRzKTs+Cgl9",
    sl.annotateFunction(function (_trigger, _inputs) {
      /* Primitive */
      return sc.TScramble(_trigger, _inputs);
    }, ["trigger", "inputs"]),
  ], [
    ["trigAllocator"],
    ["numChannels", "algorithm", "in", "dur"],
    "eyA6bnVtQ2hhbm5lbHMgOmFsZ29yaXRobSA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWdBbGxvY2F0b3IoX251bUNoYW5uZWxzLCBfYWxnb3JpdGhtLCBfaW4sIF9kdXIpOz4KCX0=",
    sl.annotateFunction(function (_numChannels, _algorithm, _in, _dur) {
      /* Primitive */
      return sc.TrigAllocator(_numChannels, _algorithm, _in, _dur);
    }, ["numChannels", "algorithm", "in", "dur"]),
  ], [
    ["trigRoundRobin"],
    ["numChannels", "in"],
    "eyA6bnVtQ2hhbm5lbHMgOmluIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVHJpZ1JvdW5kUm9iaW4oX251bUNoYW5uZWxzLCBfaW4pOz4KCX0=",
    sl.annotateFunction(function (_numChannels, _in) {
      /* Primitive */
      return sc.TrigRoundRobin(_numChannels, _in);
    }, ["numChannels", "in"]),
  ], [
    ["vbJonVerb"],
    ["in", "decay", "damping", "inputbw", "erfl", "tail"],
    "eyA6aW4gOmRlY2F5IDpkYW1waW5nIDppbnB1dGJ3IDplcmZsIDp0YWlsIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVmJKb25WZXJiKF9pbiwgX2RlY2F5LCBfZGFtcGluZywgX2lucHV0YncsIF9lcmZsLCBfdGFpbCk7PgoJfQ==",
    sl.annotateFunction(
      function (_in, _decay, _damping, _inputbw, _erfl, _tail) {
        /* Primitive */
        return sc.VbJonVerb(_in, _decay, _damping, _inputbw, _erfl, _tail);
      },
      ["in", "decay", "damping", "inputbw", "erfl", "tail"],
    ),
  ], [
    ["vosim"],
    ["trig", "freq", "nCycles", "decay"],
    "eyA6dHJpZyA6ZnJlcSA6bkN5Y2xlcyA6ZGVjYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Wb3NpbShfdHJpZywgX2ZyZXEsIF9uQ3ljbGVzLCBfZGVjYXkpOz4KCX0=",
    sl.annotateFunction(function (_trig, _freq, _nCycles, _decay) {
      /* Primitive */
      return sc.Vosim(_trig, _freq, _nCycles, _decay);
    }, ["trig", "freq", "nCycles", "decay"]),
  ], [
    ["wDistances"],
    ["gate", "x", "y", "z", "coordinateList"],
    "eyA6Z2F0ZSA6eCA6eSA6eiA6Y29vcmRpbmF0ZUxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XRGlzdGFuY2VzKF9nYXRlLCBfeCwgX3ksIF96LCBfY29vcmRpbmF0ZUxpc3QpOz4KCX0=",
    sl.annotateFunction(function (_gate, _x, _y, _z, _coordinateList) {
      /* Primitive */
      return sc.WDistances(_gate, _x, _y, _z, _coordinateList);
    }, ["gate", "x", "y", "z", "coordinateList"]),
  ], [
    ["waveLoss"],
    ["in", "drop", "outof", "mode"],
    "eyA6aW4gOmRyb3AgOm91dG9mIDptb2RlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuV2F2ZUxvc3MoX2luLCBfZHJvcCwgX291dG9mLCBfbW9kZSk7PgoJfQ==",
    sl.annotateFunction(function (_in, _drop, _outof, _mode) {
      /* Primitive */
      return sc.WaveLoss(_in, _drop, _outof, _mode);
    }, ["in", "drop", "outof", "mode"]),
  ], [
    ["wkNearest"],
    ["numChannels", "gate", "x", "y", "z", "coordinateList"],
    "eyA6bnVtQ2hhbm5lbHMgOmdhdGUgOnggOnkgOnogOmNvb3JkaW5hdGVMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuV2tOZWFyZXN0KF9udW1DaGFubmVscywgX2dhdGUsIF94LCBfeSwgX3osIF9jb29yZGluYXRlTGlzdCk7PgoJfQ==",
    sl.annotateFunction(
      function (_numChannels, _gate, _x, _y, _z, _coordinateList) {
        /* Primitive */
        return sc.WkNearest(_numChannels, _gate, _x, _y, _z, _coordinateList);
      },
      ["numChannels", "gate", "x", "y", "z", "coordinateList"],
    ),
  ]],
);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["expRandRange"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FeHBSYW5kUmFuZ2UoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
    sl.annotateFunction(function (_self, _anObject) {
      /* Primitive */
      return sc.ExpRandRange(_self, _anObject);
    }, ["self", "anObject"]),
  ], [
    ["firstArg"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GaXJzdEFyZyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
    sl.annotateFunction(function (_self, _anObject) {
      /* Primitive */
      return sc.FirstArg(_self, _anObject);
    }, ["self", "anObject"]),
  ], [
    ["randRange"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SYW5kUmFuZ2UoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
    sl.annotateFunction(function (_self, _anObject) {
      /* Primitive */
      return sc.RandRange(_self, _anObject);
    }, ["self", "anObject"]),
  ], [
    ["ring1"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SaW5nMShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
    sl.annotateFunction(function (_self, _anObject) {
      /* Primitive */
      return sc.Ring1(_self, _anObject);
    }, ["self", "anObject"]),
  ]],
);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["abs", "absoluteValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFicyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Abs(_self);
  }, ["self"]),
], [
  ["ampDb"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFtcERiKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.AmpDb(_self);
  }, ["self"]),
], [
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY0Nvcyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.ArcCos(_self);
  }, ["self"]),
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY1Npbihfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.ArcSin(_self);
  }, ["self"]),
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY1Rhbihfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.ArcTan(_self);
  }, ["self"]),
], [
  ["biLinRand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJpTGluUmFuZChfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.BiLinRand(_self);
  }, ["self"]),
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNlaWwoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Ceil(_self);
  }, ["self"]),
], [
  ["coin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvaW4oX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Coin(_self);
  }, ["self"]),
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvcyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Cos(_self);
  }, ["self"]),
], [
  ["cosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvc2goX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Cosh(_self);
  }, ["self"]),
], [
  ["cpsMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNwc01pZGkoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.CpsMidi(_self);
  }, ["self"]),
], [
  ["cube"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkN1YmVkKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Cubed(_self);
  }, ["self"]),
], [
  ["dbAmp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRiQW1wKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.DbAmp(_self);
  }, ["self"]),
], [
  ["distort"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRpc3RvcnQoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Distort(_self);
  }, ["self"]),
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkV4cChfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Exp(_self);
  }, ["self"]),
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZsb29yKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Floor(_self);
  }, ["self"]),
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZyYWMoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Frac(_self);
  }, ["self"]),
], [
  ["hanWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkhhbldpbmRvdyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.HanWindow(_self);
  }, ["self"]),
], [
  ["linRand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxpblJhbmRfKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.LinRand_(_self);
  }, ["self"]),
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Log(_self);
  }, ["self"]),
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZzEwKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Log10(_self);
  }, ["self"]),
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZzIoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Log2(_self);
  }, ["self"]),
], [
  ["midiCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZGlDcHMoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.MidiCps(_self);
  }, ["self"]),
], [
  ["midiRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZGlSYXRpbyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.MidiRatio(_self);
  }, ["self"]),
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk5lZyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Neg(_self);
  }, ["self"]),
], [
  ["ratioMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJhdGlvTWlkaShfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.RatioMidi(_self);
  }, ["self"]),
], [
  ["reciprocal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJlY2lwKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Recip(_self);
  }, ["self"]),
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpZ24oX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Sign(_self);
  }, ["self"]),
], [
  ["signedSqrt", "signedSquareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNxcnQoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Sqrt(_self);
  }, ["self"]),
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpbihfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Sin(_self);
  }, ["self"]),
], [
  ["sinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpbmgoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Sinh(_self);
  }, ["self"]),
], [
  ["softClip"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNvZnRDbGlwKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.SoftClip(_self);
  }, ["self"]),
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNxdWFyZWQoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Squared(_self);
  }, ["self"]),
], [
  ["sum3Rand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN1bTNSYW5kKF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Sum3Rand(_self);
  }, ["self"]),
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRhbihfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Tan(_self);
  }, ["self"]),
], [
  ["tanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRhbmgoX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.Tanh(_self);
  }, ["self"]),
], [
  ["triWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaVdpbmRvdyhfc2VsZik7PgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.TriWindow(_self);
  }, ["self"]),
], [
  ["welchWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldlbGNoV2luZG93KF9zZWxmKTs+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.WelchWindow(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["absDif"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BYnNEaWYoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.AbsDif(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["amClip"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbUNsaXAoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.AmClip(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["atan2"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BdGFuMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Atan2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bitAnd"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CaXRBbmQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.BitAnd(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bitOr"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CaXRPcihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.BitOr(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaGlmdExlZnQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.ShiftLeft(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaGlmdFJpZ2h0KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.ShiftRight(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["difSqr"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaWZTcXIoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.DifSqr(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GZGl2KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Fdiv(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["excess"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FeGNlc3MoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Excess(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["hypotenuse"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IeXBvdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Hypot(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FcShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Eq(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isGreater", "greaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Gt(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isGreaterOrEqual", "greaterThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Ge(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isLess", "lessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Lt(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Le(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["isUnequal", "exclamationMarkEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5OZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Ne(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["max"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYXgoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Max(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["min"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NaW4oX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Min(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["mod", "percentSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Nb2QoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Mod(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BZGQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Add(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["power", "circumflexAccent"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Qb3coX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Pow(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["quotient", "solidusSolidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JZGl2KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Idiv(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["round"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Sb3VuZFRvKF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.RoundTo(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["scaleNegative"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TY2FsZU5lZyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.ScaleNeg(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["signedGcd"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HY2QoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Gcd(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["signedLcm"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MY20oX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Lcm(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Qb3coX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Pow(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["sqrDif"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TcXJEaWYoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.SqrDif(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdWIoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Sub(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["tableRand"],
  ["bufnum", "trig"],
  "eyA6YnVmbnVtIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVGFibGVSYW5kKF90cmlnLCBfYnVmbnVtKTs+Cgl9",
  sl.annotateFunction(function (_bufnum, _trig) {
    /* Primitive */
    return sc.TableRand(_trig, _bufnum);
  }, ["bufnum", "trig"]),
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NdWwoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Mul(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["truncate"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5UcnVuYyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Trunc(_self, _anObject);
  }, ["self", "anObject"]),
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["bilateralClip"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DbGlwMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Clip2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bilateralFold"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb2xkMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Fold2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["bilateralWrap"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XcmFwMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Primitive */
    return sc.Wrap2(_self, _anObject);
  }, ["self", "anObject"]),
], [
  ["clip"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNsaXAoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lo, _hi) {
    /* Primitive */
    return sc.Clip(_in, _lo, _hi);
  }, ["in", "lo", "hi"]),
], [
  ["degreeToKey"],
  ["bufnum", "in", "octave"],
  "eyA6YnVmbnVtIDppbiA6b2N0YXZlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVncmVlVG9LZXkoX2J1Zm51bSwgX2luLCBfb2N0YXZlKTs+Cgl9",
  sl.annotateFunction(function (_bufnum, _in, _octave) {
    /* Primitive */
    return sc.DegreeToKey(_bufnum, _in, _octave);
  }, ["bufnum", "in", "octave"]),
], [
  ["fold"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZvbGQoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lo, _hi) {
    /* Primitive */
    return sc.Fold(_in, _lo, _hi);
  }, ["in", "lo", "hi"]),
], [
  ["linExp"],
  ["in", "srclo", "srchi", "dstlo", "dsthi"],
  "eyA6aW4gOnNyY2xvIDpzcmNoaSA6ZHN0bG8gOmRzdGhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluRXhwKF9pbiwgX3NyY2xvLCBfc3JjaGksIF9kc3RsbywgX2RzdGhpKTs+Cgl9",
  sl.annotateFunction(function (_in, _srclo, _srchi, _dstlo, _dsthi) {
    /* Primitive */
    return sc.LinExp(_in, _srclo, _srchi, _dstlo, _dsthi);
  }, ["in", "srclo", "srchi", "dstlo", "dsthi"]),
], [
  ["medianFilter"],
  ["in", "r"],
  "eyA6aW4gOnIgfAoJCXIuaXNOdW1iZXIuaWYgewoJCQl1bmNoZWNrZWRNZWRpYW5GaWx0ZXIoaW4sIEZsb2F0KHIpKQoJCX0gewoJCQlpbi5lcnJvcignbWVkaWFuRmlsdGVyOiBsZW5ndGggbm90IHNjYWxhcicsIFtyXSkKCQl9Cgl9",
  sl.annotateFunction(function (_in, _r) {
    /* Statements */
    return _if_3(
      _isNumber_1(_r),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedMedianFilter_2(_in, _Float_1(_r));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_in, "medianFilter: length not scalar", [_r]);
      }, []),
    );
  }, ["in", "r"]),
], [
  ["modularDistance", "modDif"],
  ["x", "y", "mod"],
  "eyA6eCA6eSA6bW9kIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9kRGlmKF94LCBfeSwgX21vZCk7PgoJfQ==",
  sl.annotateFunction(function (_x, _y, _mod) {
    /* Primitive */
    return sc.ModDif(_x, _y, _mod);
  }, ["x", "y", "mod"]),
], [
  ["plus", "plusSign"],
  ["in0", "in1", "in2", "in3"],
  "eyA6aW4wIDppbjEgOmluMiA6aW4zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3VtNChfaW4wLCBfaW4xLCBfaW4yLCBfaW4zKTs+Cgl9",
  sl.annotateFunction(function (_in0, _in1, _in2, _in3) {
    /* Primitive */
    return sc.Sum4(_in0, _in1, _in2, _in3);
  }, ["in0", "in1", "in2", "in3"]),
], [
  ["timesPlus", "asteriskPlusSign"],
  ["in", "mul", "add"],
  "eyA6aW4gOm11bCA6YWRkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTXVsQWRkKF9pbiwgX211bCwgX2FkZCk7PgoJfQ==",
  sl.annotateFunction(function (_in, _mul, _add) {
    /* Primitive */
    return sc.MulAdd(_in, _mul, _add);
  }, ["in", "mul", "add"]),
], [
  ["uncheckedMedianFilter"],
  ["in", "r"],
  "eyA6aW4gOnIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNjLk1lZGlhbihfciAqIDIuMCArIDEuMCwgX2luKTsKCQk+Cgl9",
  sl.annotateFunction(function (_in, _r) {
    /* Primitive */
    return sc.Median(_r * 2.0 + 1.0, _in);
  }, ["in", "r"]),
], [
  ["wrap"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldyYXAoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  sl.annotateFunction(function (_in, _lo, _hi) {
    /* Primitive */
    return sc.Wrap(_in, _lo, _hi);
  }, ["in", "lo", "hi"]),
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["clip"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwKC0xLjAsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _clip_3(_self, -1.0, 1.0);
  }, ["self"]),
], [
  ["fold"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb2xkKC0xLjAsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fold_3(_self, -1.0, 1.0);
  }, ["self"]),
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZCgxLjApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _round_2(_self, 1.0);
  }, ["self"]),
], [
  ["truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cnVuY2F0ZSgxLjApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _truncate_2(_self, 1.0);
  }, ["self"]),
], [
  ["unitCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxMDAuMCkubWlkaUNwcwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiCps_1(_asterisk_2(_self, 100.0));
  }, ["self"]),
], [
  ["wrap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53cmFwKC0xLjAsIDEuMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _wrap_3(_self, -1.0, 1.0);
  }, ["self"]),
]]);
