/*  Requires: Ugen  */

_declareMethodList_3(["Void"], "UgenBindings", [[
  ["blockSize"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CbG9ja1NpemUoKTs+Cgl9",
  function () {
    return sc.BlockSize();
  },
], [
  ["brownNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ccm93bk5vaXNlKCk7PgoJfQ==",
  function () {
    return sc.BrownNoise();
  },
], [
  ["clipNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DbGlwTm9pc2UoKTs+Cgl9",
  function () {
    return sc.ClipNoise();
  },
], [
  ["controlDur"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db250cm9sRHVyKCk7PgoJfQ==",
  function () {
    return sc.ControlDur();
  },
], [
  ["controlRate"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db250cm9sUmF0ZSgpOz4KCX0=",
  function () {
    return sc.ControlRate();
  },
], [
  ["greyNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HcmF5Tm9pc2UoKTs+Cgl9",
  function () {
    return sc.GrayNoise();
  },
], [
  ["numOutputBuses"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5OdW1PdXRwdXRCdXNlcygpOz4KCX0=",
  function () {
    return sc.NumOutputBuses();
  },
], [
  ["pinkNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaW5rTm9pc2UoKTs+Cgl9",
  function () {
    return sc.PinkNoise();
  },
], [
  ["radiansPerSample"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SYWRpYW5zUGVyU2FtcGxlKCk7PgoJfQ==",
  function () {
    return sc.RadiansPerSample();
  },
], [
  ["sampleDur"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVEdXIoKTs+Cgl9",
  function () {
    return sc.SampleDur();
  },
], [
  ["sampleRate"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVSYXRlKCk7PgoJfQ==",
  function () {
    return sc.SampleRate();
  },
], [
  ["whiteNoise"],
  [],
  "ewoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XaGl0ZU5vaXNlKCk7PgoJfQ==",
  function () {
    return sc.WhiteNoise();
  },
]]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["a2K"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BMksoX2luKTs+Cgl9",
  function (_in) {
    return sc.A2K(_in);
  },
], [
  ["allpassC"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzQyhfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.AllpassC(_in, _maxdelaytime, _delaytime, _decaytime);
  },
], [
  ["allpassL"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzTChfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.AllpassL(_in, _maxdelaytime, _delaytime, _decaytime);
  },
], [
  ["allpassN"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbGxwYXNzTihfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.AllpassN(_in, _maxdelaytime, _delaytime, _decaytime);
  },
], [
  ["amplitudeFollower"],
  ["in", "attackTime", "releaseTime"],
  "eyA6aW4gOmF0dGFja1RpbWUgOnJlbGVhc2VUaW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wbGl0dWRlKF9pbiwgX2F0dGFja1RpbWUsIF9yZWxlYXNlVGltZSk7PgoJfQ==",
  function (_in, _attackTime, _releaseTime) {
    return sc.Amplitude(_in, _attackTime, _releaseTime);
  },
], [
  ["apf"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFwZihfaW4sIF9mcmVxLCBfcmFkaXVzKTs+Cgl9",
  function (_in, _freq, _radius) {
    return sc.Apf(_in, _freq, _radius);
  },
], [
  ["bAllPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkFsbFBhc3MoX2luLCBfZnJlcSwgX3JxKTs+Cgl9",
  function (_in, _freq, _rq) {
    return sc.BAllPass(_in, _freq, _rq);
  },
], [
  ["bBandPass"],
  ["in", "freq", "bw"],
  "eyA6aW4gOmZyZXEgOmJ3IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkJhbmRQYXNzKF9pbiwgX2ZyZXEsIF9idyk7PgoJfQ==",
  function (_in, _freq, _bw) {
    return sc.BBandPass(_in, _freq, _bw);
  },
], [
  ["bBandStop"],
  ["in", "freq", "bw"],
  "eyA6aW4gOmZyZXEgOmJ3IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkJhbmRTdG9wKF9pbiwgX2ZyZXEsIF9idyk7PgoJfQ==",
  function (_in, _freq, _bw) {
    return sc.BBandStop(_in, _freq, _bw);
  },
], [
  ["bHiPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkhpUGFzcyhfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  function (_in, _freq, _rq) {
    return sc.BHiPass(_in, _freq, _rq);
  },
], [
  ["bHiShelf"],
  ["in", "freq", "rs", "db"],
  "eyA6aW4gOmZyZXEgOnJzIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJIaVNoZWxmKF9pbiwgX2ZyZXEsIF9ycywgX2RiKTs+Cgl9",
  function (_in, _freq, _rs, _db) {
    return sc.BHiShelf(_in, _freq, _rs, _db);
  },
], [
  ["bLowPass"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkxvd1Bhc3MoX2luLCBfZnJlcSwgX3JxKTs+Cgl9",
  function (_in, _freq, _rq) {
    return sc.BLowPass(_in, _freq, _rq);
  },
], [
  ["bLowShelf"],
  ["in", "freq", "rs", "db"],
  "eyA6aW4gOmZyZXEgOnJzIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJMb3dTaGVsZihfaW4sIF9mcmVxLCBfcnMsIF9kYik7PgoJfQ==",
  function (_in, _freq, _rs, _db) {
    return sc.BLowShelf(_in, _freq, _rs, _db);
  },
], [
  ["bMoog"],
  ["in", "freq", "q", "mode", "saturation"],
  "eyA6aW4gOmZyZXEgOnEgOm1vZGUgOnNhdHVyYXRpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CTW9vZyhfaW4sIF9mcmVxLCBfcSwgX21vZGUsIF9zYXR1cmF0aW9uKTs+Cgl9",
  function (_in, _freq, _q, _mode, _saturation) {
    return sc.BMoog(_in, _freq, _q, _mode, _saturation);
  },
], [
  ["bPeakEq"],
  ["in", "freq", "rq", "db"],
  "eyA6aW4gOmZyZXEgOnJxIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJQZWFrRXEoX2luLCBfZnJlcSwgX3JxLCBfZGIpOz4KCX0=",
  function (_in, _freq, _rq, _db) {
    return sc.BPeakEq(_in, _freq, _rq, _db);
  },
], [
  ["balance2"],
  ["left", "right", "pos", "level"],
  "eyA6bGVmdCA6cmlnaHQgOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CYWxhbmNlMihfbGVmdCwgX3JpZ2h0LCBfcG9zLCBfbGV2ZWwpOz4KCX0=",
  function (_left, _right, _pos, _level) {
    return sc.Balance2(_left, _right, _pos, _level);
  },
], [
  ["bfDecode1"],
  ["w", "x", "y", "z", "azimuth", "elevation", "wComp"],
  "eyA6dyA6eCA6eSA6eiA6YXppbXV0aCA6ZWxldmF0aW9uIDp3Q29tcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJmRGVjb2RlMShfdywgX3gsIF95LCBfeiwgX2F6aW11dGgsIF9lbGV2YXRpb24sIF93Q29tcCk7PgoJfQ==",
  function (_w, _x, _y, _z, _azimuth, _elevation, _wComp) {
    return sc.BfDecode1(_w, _x, _y, _z, _azimuth, _elevation, _wComp);
  },
], [
  ["bfEncode1"],
  ["input", "azimuth", "elevation", "rho", "gain", "wComp"],
  "eyA6aW5wdXQgOmF6aW11dGggOmVsZXZhdGlvbiA6cmhvIDpnYWluIDp3Q29tcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJmRW5jb2RlMShfaW5wdXQsIF9hemltdXRoLCBfZWxldmF0aW9uLCBfcmhvLCBfZ2FpbiwgX3dDb21wKTs+Cgl9",
  function (_input, _azimuth, _elevation, _rho, _gain, _wComp) {
    return sc.BfEncode1(_input, _azimuth, _elevation, _rho, _gain, _wComp);
  },
], [
  ["bpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnBmKF9pbiwgX2ZyZXEsIF9ycSk7PgoJfQ==",
  function (_in, _freq, _rq) {
    return sc.Bpf(_in, _freq, _rq);
  },
], [
  ["bpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CcHoyKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Bpz2(_in);
  },
], [
  ["brf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnJmKF9pbiwgX2ZyZXEsIF9ycSk7PgoJfQ==",
  function (_in, _freq, _rq) {
    return sc.Brf(_in, _freq, _rq);
  },
], [
  ["brz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CcnoyKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Brz2(_in);
  },
], [
  ["combC"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iQyhfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.CombC(_in, _maxdelaytime, _delaytime, _decaytime);
  },
], [
  ["combL"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iTChfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.CombL(_in, _maxdelaytime, _delaytime, _decaytime);
  },
], [
  ["combN"],
  ["in", "maxdelaytime", "delaytime", "decaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21iTihfaW4sIF9tYXhkZWxheXRpbWUsIF9kZWxheXRpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _maxdelaytime, _delaytime, _decaytime) {
    return sc.CombN(_in, _maxdelaytime, _delaytime, _decaytime);
  },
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
  function (
    _in,
    _control,
    _thresh,
    _slopeBelow,
    _slopeAbove,
    _clampTime,
    _relaxTime,
  ) {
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
], [
  ["convolution"],
  ["in", "kernel", "framesize"],
  "eyA6aW4gOmtlcm5lbCA6ZnJhbWVzaXplIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ29udm9sdXRpb24oX2luLCBfa2VybmVsLCBfZnJhbWVzaXplKTs+Cgl9",
  function (_in, _kernel, _framesize) {
    return sc.Convolution(_in, _kernel, _framesize);
  },
], [
  ["decay"],
  ["in", "decayTime"],
  "eyA6aW4gOmRlY2F5VGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlY2F5KF9pbiwgX2RlY2F5VGltZSk7PgoJfQ==",
  function (_in, _decayTime) {
    return sc.Decay(_in, _decayTime);
  },
], [
  ["decay2"],
  ["in", "attackTime", "decayTime"],
  "eyA6aW4gOmF0dGFja1RpbWUgOmRlY2F5VGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlY2F5MihfaW4sIF9hdHRhY2tUaW1lLCBfZGVjYXlUaW1lKTs+Cgl9",
  function (_in, _attackTime, _decayTime) {
    return sc.Decay2(_in, _attackTime, _decayTime);
  },
], [
  ["delay1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWxheTEoX2luKTs+Cgl9",
  function (_in) {
    return sc.Delay1(_in);
  },
], [
  ["delay2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWxheTIoX2luKTs+Cgl9",
  function (_in) {
    return sc.Delay2(_in);
  },
], [
  ["delayC"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlDKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  function (_in, _maxdelaytime, _delaytime) {
    return sc.DelayC(_in, _maxdelaytime, _delaytime);
  },
], [
  ["delayL"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlMKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  function (_in, _maxdelaytime, _delaytime) {
    return sc.DelayL(_in, _maxdelaytime, _delaytime);
  },
], [
  ["delayMap"],
  ["bufNum", "in", "dynamic", "spec"],
  "eyA6YnVmTnVtIDppbiA6ZHluYW1pYyA6c3BlYyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlbGF5TWFwKF9idWZOdW0sIF9pbiwgX2R5bmFtaWMsIF9zcGVjKTs+Cgl9",
  function (_bufNum, _in, _dynamic, _spec) {
    return sc.DelayMap(_bufNum, _in, _dynamic, _spec);
  },
], [
  ["delayN"],
  ["in", "maxdelaytime", "delaytime"],
  "eyA6aW4gOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVsYXlOKF9pbiwgX21heGRlbGF5dGltZSwgX2RlbGF5dGltZSk7PgoJfQ==",
  function (_in, _maxdelaytime, _delaytime) {
    return sc.DelayN(_in, _maxdelaytime, _delaytime);
  },
], [
  ["demand"],
  ["trig", "reset", "demandUGens"],
  "eyA6dHJpZyA6cmVzZXQgOmRlbWFuZFVHZW5zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVtYW5kKF90cmlnLCBfcmVzZXQsIF9kZW1hbmRVR2Vucyk7PgoJfQ==",
  function (_trig, _reset, _demandUGens) {
    return sc.Demand(_trig, _reset, _demandUGens);
  },
], [
  ["detectSilence"],
  ["in", "amp", "time", "doneAction"],
  "eyA6aW4gOmFtcCA6dGltZSA6ZG9uZUFjdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRldGVjdFNpbGVuY2UoX2luLCBfYW1wLCBfdGltZSwgX2RvbmVBY3Rpb24pOz4KCX0=",
  function (_in, _amp, _time, _doneAction) {
    return sc.DetectSilence(_in, _amp, _time, _doneAction);
  },
], [
  ["formlet"],
  ["in", "freq", "attacktime", "decaytime"],
  "eyA6aW4gOmZyZXEgOmF0dGFja3RpbWUgOmRlY2F5dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZvcm1sZXQoX2luLCBfZnJlcSwgX2F0dGFja3RpbWUsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _freq, _attacktime, _decaytime) {
    return sc.Formlet(_in, _freq, _attacktime, _decaytime);
  },
], [
  ["freeVerb"],
  ["in", "mix", "room", "damp"],
  "eyA6aW4gOm1peCA6cm9vbSA6ZGFtcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZyZWVWZXJiKF9pbiwgX21peCwgX3Jvb20sIF9kYW1wKTs+Cgl9",
  function (_in, _mix, _room, _damp) {
    return sc.FreeVerb(_in, _mix, _room, _damp);
  },
], [
  ["freeVerb2"],
  ["in", "in2", "mix", "room", "damp"],
  "eyA6aW4gOmluMiA6bWl4IDpyb29tIDpkYW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlZVZlcmIyKF9pbiwgX2luMiwgX21peCwgX3Jvb20sIF9kYW1wKTs+Cgl9",
  function (_in, _in2, _mix, _room, _damp) {
    return sc.FreeVerb2(_in, _in2, _mix, _room, _damp);
  },
], [
  ["freqShift"],
  ["in", "freq", "phase"],
  "eyA6aW4gOmZyZXEgOnBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlcVNoaWZ0KF9pbiwgX2ZyZXEsIF9waGFzZSk7PgoJfQ==",
  function (_in, _freq, _phase) {
    return sc.FreqShift(_in, _freq, _phase);
  },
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
], [
  ["gate"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HYXRlKF9pbiwgX3RyaWcpOz4KCX0=",
  function (_in, _trig) {
    return sc.Gate(_in, _trig);
  },
], [
  ["hasher"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IYXNoZXIoX2luKTs+Cgl9",
  function (_in) {
    return sc.Hasher(_in);
  },
], [
  ["hilbertTransform"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IaWxiZXJ0KF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Hilbert(_in);
  },
], [
  ["hpf"],
  ["in", "freq"],
  "eyA6aW4gOmZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcGYoX2luLCBfZnJlcSk7PgoJfQ==",
  function (_in, _freq) {
    return sc.Hpf(_in, _freq);
  },
], [
  ["hpz1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcHoxKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Hpz1(_in);
  },
], [
  ["hpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IcHoyKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Hpz2(_in);
  },
], [
  ["inRange"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluUmFuZ2UoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  function (_in, _lo, _hi) {
    return sc.InRange(_in, _lo, _hi);
  },
], [
  ["integrator"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JbnRlZ3JhdG9yKF9pbiwgX2NvZWYpOz4KCX0=",
  function (_in, _coef) {
    return sc.Integrator(_in, _coef);
  },
], [
  ["k2A"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LMkEoX2luKTs+Cgl9",
  function (_in) {
    return sc.K2A(_in);
  },
], [
  ["klank"],
  ["input", "freqscale", "freqoffset", "decayscale", "specificationsListRef"],
  "eyA6aW5wdXQgOmZyZXFzY2FsZSA6ZnJlcW9mZnNldCA6ZGVjYXlzY2FsZSA6c3BlY2lmaWNhdGlvbnNMaXN0UmVmIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuS2xhbmsoX2lucHV0LCBfZnJlcXNjYWxlLCBfZnJlcW9mZnNldCwgX2RlY2F5c2NhbGUsIF9zcGVjaWZpY2F0aW9uc0xpc3RSZWYpOz4KCX0=",
  function (
    _input,
    _freqscale,
    _freqoffset,
    _decayscale,
    _specificationsListRef,
  ) {
    return sc.Klank(
      _input,
      _freqscale,
      _freqoffset,
      _decayscale,
      _specificationsListRef,
    );
  },
], [
  ["lag"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWcoX2luLCBfbGFnVGltZSk7PgoJfQ==",
  function (_in, _lagTime) {
    return sc.Lag(_in, _lagTime);
  },
], [
  ["lag2"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWcyKF9pbiwgX2xhZ1RpbWUpOz4KCX0=",
  function (_in, _lagTime) {
    return sc.Lag2(_in, _lagTime);
  },
], [
  ["lag3"],
  ["in", "lagTime"],
  "eyA6aW4gOmxhZ1RpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYWczKF9pbiwgX2xhZ1RpbWUpOz4KCX0=",
  function (_in, _lagTime) {
    return sc.Lag3(_in, _lagTime);
  },
], [
  ["lag3Ud"],
  ["in", "lagTimeU", "lagTimeD"],
  "eyA6aW4gOmxhZ1RpbWVVIDpsYWdUaW1lRCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxhZzNVZChfaW4sIF9sYWdUaW1lVSwgX2xhZ1RpbWVEKTs+Cgl9",
  function (_in, _lagTimeU, _lagTimeD) {
    return sc.Lag3Ud(_in, _lagTimeU, _lagTimeD);
  },
], [
  ["lagUd"],
  ["in", "lagTimeU", "lagTimeD"],
  "eyA6aW4gOmxhZ1RpbWVVIDpsYWdUaW1lRCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxhZ1VkKF9pbiwgX2xhZ1RpbWVVLCBfbGFnVGltZUQpOz4KCX0=",
  function (_in, _lagTimeU, _lagTimeD) {
    return sc.LagUd(_in, _lagTimeU, _lagTimeD);
  },
], [
  ["latch"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MYXRjaChfaW4sIF90cmlnKTs+Cgl9",
  function (_in, _trig) {
    return sc.Latch(_in, _trig);
  },
], [
  ["leakDc"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZWFrRGMoX2luLCBfY29lZik7PgoJfQ==",
  function (_in, _coef) {
    return sc.LeakDc(_in, _coef);
  },
], [
  ["limiter"],
  ["in", "level", "dur"],
  "eyA6aW4gOmxldmVsIDpkdXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW1pdGVyKF9pbiwgX2xldmVsLCBfZHVyKTs+Cgl9",
  function (_in, _level, _dur) {
    return sc.Limiter(_in, _level, _dur);
  },
], [
  ["linPan2"],
  ["in", "pos", "level"],
  "eyA6aW4gOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5QYW4yKF9pbiwgX3BvcywgX2xldmVsKTs+Cgl9",
  function (_in, _pos, _level) {
    return sc.LinPan2(_in, _pos, _level);
  },
], [
  ["linXFade2"],
  ["inA", "inB", "pan"],
  "eyA6aW5BIDppbkIgOnBhbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxpblhGYWRlMihfaW5BLCBfaW5CLCBfcGFuKTs+Cgl9",
  function (_inA, _inB, _pan) {
    return sc.LinXFade2(_inA, _inB, _pan);
  },
], [
  ["lpf"],
  ["in", "freq"],
  "eyA6aW4gOmZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McGYoX2luLCBfZnJlcSk7PgoJfQ==",
  function (_in, _freq) {
    return sc.Lpf(_in, _freq);
  },
], [
  ["lpz1"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McHoxKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Lpz1(_in);
  },
], [
  ["lpz2"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5McHoyKF9pbik7PgoJfQ==",
  function (_in) {
    return sc.Lpz2(_in);
  },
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
], [
  ["mantissaMask"],
  ["in", "bits"],
  "eyA6aW4gOmJpdHMgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYW50aXNzYU1hc2soX2luLCBfYml0cyk7PgoJfQ==",
  function (_in, _bits) {
    return sc.MantissaMask(_in, _bits);
  },
], [
  ["midEq"],
  ["in", "freq", "rq", "db"],
  "eyA6aW4gOmZyZXEgOnJxIDpkYiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZEVxKF9pbiwgX2ZyZXEsIF9ycSwgX2RiKTs+Cgl9",
  function (_in, _freq, _rq, _db) {
    return sc.MidEq(_in, _freq, _rq, _db);
  },
], [
  ["moogFf"],
  ["in", "freq", "gain", "reset"],
  "eyA6aW4gOmZyZXEgOmdhaW4gOnJlc2V0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9vZ0ZmKF9pbiwgX2ZyZXEsIF9nYWluLCBfcmVzZXQpOz4KCX0=",
  function (_in, _freq, _gain, _reset) {
    return sc.MoogFf(_in, _freq, _gain, _reset);
  },
], [
  ["moogVcf"],
  ["in", "fco", "res"],
  "eyA6aW4gOmZjbyA6cmVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9vZ1ZjZihfaW4sIF9mY28sIF9yZXMpOz4KCX0=",
  function (_in, _fco, _res) {
    return sc.MoogVcf(_in, _fco, _res);
  },
], [
  ["normalizer"],
  ["in", "level", "dur"],
  "eyA6aW4gOmxldmVsIDpkdXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ob3JtYWxpemVyKF9pbiwgX2xldmVsLCBfZHVyKTs+Cgl9",
  function (_in, _level, _dur) {
    return sc.Normalizer(_in, _level, _dur);
  },
], [
  ["onePole"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PbmVQb2xlKF9pbiwgX2NvZWYpOz4KCX0=",
  function (_in, _coef) {
    return sc.OnePole(_in, _coef);
  },
], [
  ["oneZero"],
  ["in", "coef"],
  "eyA6aW4gOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PbmVaZXJvKF9pbiwgX2NvZWYpOz4KCX0=",
  function (_in, _coef) {
    return sc.OneZero(_in, _coef);
  },
], [
  ["pan2"],
  ["in", "pos", "level"],
  "eyA6aW4gOnBvcyA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QYW4yKF9pbiwgX3BvcywgX2xldmVsKTs+Cgl9",
  function (_in, _pos, _level) {
    return sc.Pan2(_in, _pos, _level);
  },
], [
  ["panB"],
  ["in", "azimuth", "elevation", "gain"],
  "eyA6aW4gOmF6aW11dGggOmVsZXZhdGlvbiA6Z2FpbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBhbkIoX2luLCBfYXppbXV0aCwgX2VsZXZhdGlvbiwgX2dhaW4pOz4KCX0=",
  function (_in, _azimuth, _elevation, _gain) {
    return sc.PanB(_in, _azimuth, _elevation, _gain);
  },
], [
  ["panB2"],
  ["input", "azimuth", "gain"],
  "eyA6aW5wdXQgOmF6aW11dGggOmdhaW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QYW5CMihfaW5wdXQsIF9hemltdXRoLCBfZ2Fpbik7PgoJfQ==",
  function (_input, _azimuth, _gain) {
    return sc.PanB2(_input, _azimuth, _gain);
  },
], [
  ["peakFollower"],
  ["in", "decay"],
  "eyA6aW4gOmRlY2F5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUGVha0ZvbGxvd2VyKF9pbiwgX2RlY2F5KTs+Cgl9",
  function (_in, _decay) {
    return sc.PeakFollower(_in, _decay);
  },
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
], [
  ["pitchShift"],
  ["in", "windowSize", "pitchRatio", "pitchDispersion", "timeDispersion"],
  "eyA6aW4gOndpbmRvd1NpemUgOnBpdGNoUmF0aW8gOnBpdGNoRGlzcGVyc2lvbiA6dGltZURpc3BlcnNpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaXRjaFNoaWZ0KF9pbiwgX3dpbmRvd1NpemUsIF9waXRjaFJhdGlvLCBfcGl0Y2hEaXNwZXJzaW9uLCBfdGltZURpc3BlcnNpb24pOz4KCX0=",
  function (_in, _windowSize, _pitchRatio, _pitchDispersion, _timeDispersion) {
    return sc.PitchShift(
      _in,
      _windowSize,
      _pitchRatio,
      _pitchDispersion,
      _timeDispersion,
    );
  },
], [
  ["pluck"],
  ["in", "trig", "maxdelaytime", "delaytime", "decaytime", "coef"],
  "eyA6aW4gOnRyaWcgOm1heGRlbGF5dGltZSA6ZGVsYXl0aW1lIDpkZWNheXRpbWUgOmNvZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QbHVjayhfaW4sIF90cmlnLCBfbWF4ZGVsYXl0aW1lLCBfZGVsYXl0aW1lLCBfZGVjYXl0aW1lLCBfY29lZik7PgoJfQ==",
  function (_in, _trig, _maxdelaytime, _delaytime, _decaytime, _coef) {
    return sc.Pluck(_in, _trig, _maxdelaytime, _delaytime, _decaytime, _coef);
  },
], [
  ["resonz"],
  ["in", "freq", "bwr"],
  "eyA6aW4gOmZyZXEgOmJ3ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJlc29ueihfaW4sIF9mcmVxLCBfYndyKTs+Cgl9",
  function (_in, _freq, _bwr) {
    return sc.Resonz(_in, _freq, _bwr);
  },
], [
  ["rhpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmhwZihfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  function (_in, _freq, _rq) {
    return sc.Rhpf(_in, _freq, _rq);
  },
], [
  ["ringz"],
  ["in", "freq", "decaytime"],
  "eyA6aW4gOmZyZXEgOmRlY2F5dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJpbmd6KF9pbiwgX2ZyZXEsIF9kZWNheXRpbWUpOz4KCX0=",
  function (_in, _freq, _decaytime) {
    return sc.Ringz(_in, _freq, _decaytime);
  },
], [
  ["rlpf"],
  ["in", "freq", "rq"],
  "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmxwZihfaW4sIF9mcmVxLCBfcnEpOz4KCX0=",
  function (_in, _freq, _rq) {
    return sc.Rlpf(_in, _freq, _rq);
  },
], [
  ["runningMax"],
  ["in", "trig"],
  "eyA6aW4gOnRyaWcgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SdW5uaW5nTWF4KF9pbiwgX3RyaWcpOz4KCX0=",
  function (_in, _trig) {
    return sc.RunningMax(_in, _trig);
  },
], [
  ["runningSum"],
  ["in", "numsamp"],
  "eyA6aW4gOm51bXNhbXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SdW5uaW5nU3VtKF9pbiwgX251bXNhbXApOz4KCX0=",
  function (_in, _numsamp) {
    return sc.RunningSum(_in, _numsamp);
  },
], [
  ["sanitize"],
  ["in", "replace"],
  "eyA6aW4gOnJlcGxhY2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW5pdGl6ZShfaW4sIF9yZXBsYWNlKTs+Cgl9",
  function (_in, _replace) {
    return sc.Sanitize(_in, _replace);
  },
], [
  ["schmidt"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNjaG1pZHQoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  function (_in, _lo, _hi) {
    return sc.Schmidt(_in, _lo, _hi);
  },
], [
  ["slew"],
  ["in", "up", "dn"],
  "eyA6aW4gOnVwIDpkbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNsZXcoX2luLCBfdXAsIF9kbik7PgoJfQ==",
  function (_in, _up, _dn) {
    return sc.Slew(_in, _up, _dn);
  },
], [
  ["slope"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TbG9wZShfaW4pOz4KCX0=",
  function (_in) {
    return sc.Slope(_in);
  },
], [
  ["spring"],
  ["in", "spring", "damp"],
  "eyA6aW4gOnNwcmluZyA6ZGFtcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNwcmluZyhfaW4sIF9zcHJpbmcsIF9kYW1wKTs+Cgl9",
  function (_in, _spring, _damp) {
    return sc.Spring(_in, _spring, _damp);
  },
], [
  ["tDelay"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlREZWxheShfaW4sIF9kdXIpOz4KCX0=",
  function (_in, _dur) {
    return sc.TDelay(_in, _dur);
  },
], [
  ["trig"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWcoX2luLCBfZHVyKTs+Cgl9",
  function (_in, _dur) {
    return sc.Trig(_in, _dur);
  },
], [
  ["trig1"],
  ["in", "dur"],
  "eyA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWcxKF9pbiwgX2R1cik7PgoJfQ==",
  function (_in, _dur) {
    return sc.Trig1(_in, _dur);
  },
], [
  ["twIndex"],
  ["input", "normalize", "array"],
  "eyA6aW5wdXQgOm5vcm1hbGl6ZSA6YXJyYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ud0luZGV4KF9pbnB1dCwgX25vcm1hbGl6ZSwgX2FycmF5KTs+Cgl9",
  function (_input, _normalize, _array) {
    return sc.TwIndex(_input, _normalize, _array);
  },
], [
  ["twoPole"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlR3b1BvbGUoX2luLCBfZnJlcSwgX3JhZGl1cyk7PgoJfQ==",
  function (_in, _freq, _radius) {
    return sc.TwoPole(_in, _freq, _radius);
  },
], [
  ["twoZero"],
  ["in", "freq", "radius"],
  "eyA6aW4gOmZyZXEgOnJhZGl1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlR3b1plcm8oX2luLCBfZnJlcSwgX3JhZGl1cyk7PgoJfQ==",
  function (_in, _freq, _radius) {
    return sc.TwoZero(_in, _freq, _radius);
  },
], [
  ["xFade2"],
  ["inA", "inB", "pan", "level"],
  "eyA6aW5BIDppbkIgOnBhbiA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5YRmFkZTIoX2luQSwgX2luQiwgX3BhbiwgX2xldmVsKTs+Cgl9",
  function (_inA, _inB, _pan, _level) {
    return sc.XFade2(_inA, _inB, _pan, _level);
  },
], [
  ["zeroCrossing"],
  ["in"],
  "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5aZXJvQ3Jvc3NpbmcoX2luKTs+Cgl9",
  function (_in) {
    return sc.ZeroCrossing(_in);
  },
]]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["firstOrderFilterSection", "fos"],
  ["in", "a0", "a1", "b1"],
  "eyA6aW4gOmEwIDphMSA6YjEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb3MoX2luLCBfYTAsIF9hMSwgX2IxKTs+Cgl9",
  function (_in, _a0, _a1, _b1) {
    return sc.Fos(_in, _a0, _a1, _b1);
  },
], [
  ["secondOrderFilterSection", "sos"],
  ["in", "a0", "a1", "a2", "b1", "b2"],
  "eyA6aW4gOmEwIDphMSA6YTIgOmIxIDpiMiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNvcyhfaW4sIF9hMCwgX2ExLCBfYTIsIF9iMSwgX2IyKTs+Cgl9",
  function (_in, _a0, _a1, _a2, _b1, _b2) {
    return sc.Sos(_in, _a0, _a1, _a2, _b1, _b2);
  },
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["ampComp"],
    ["freq", "root", "exp"],
    "eyA6ZnJlcSA6cm9vdCA6ZXhwIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wQ29tcChfZnJlcSwgX3Jvb3QsIF9leHApOz4KCX0=",
    function (_freq, _root, _exp) {
      return sc.AmpComp(_freq, _root, _exp);
    },
  ], [
    ["ampCompA"],
    ["freq", "root", "minAmp", "rootAmp"],
    "eyA6ZnJlcSA6cm9vdCA6bWluQW1wIDpyb290QW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW1wQ29tcEEoX2ZyZXEsIF9yb290LCBfbWluQW1wLCBfcm9vdEFtcCk7PgoJfQ==",
    function (_freq, _root, _minAmp, _rootAmp) {
      return sc.AmpCompA(_freq, _root, _minAmp, _rootAmp);
    },
  ], [
    ["blip"],
    ["freq", "numharm"],
    "eyA6ZnJlcSA6bnVtaGFybSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJsaXAoX2ZyZXEsIF9udW1oYXJtKTs+Cgl9",
    function (_freq, _numharm) {
      return sc.Blip(_freq, _numharm);
    },
  ], [
    ["bufDetectIndex"],
    ["bufnum", "input"],
    "eyA6YnVmbnVtIDppbnB1dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRldGVjdEluZGV4KF9idWZudW0sIF9pbnB1dCk7PgoJfQ==",
    function (_bufnum, _input) {
      return sc.DetectIndex(_bufnum, _input);
    },
  ], [
    ["bufDur"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmRHVyKF9idWZudW0pOz4KCX0=",
    function (_bufnum) {
      return sc.BufDur(_bufnum);
    },
  ], [
    ["bufFrames"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmRnJhbWVzKF9idWZudW0pOz4KCX0=",
    function (_bufnum) {
      return sc.BufFrames(_bufnum);
    },
  ], [
    ["bufIndexClip"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluZGV4KF9idWZudW0sIF9pbik7PgoJfQ==",
    function (_bufnum, _in) {
      return sc.Index(_bufnum, _in);
    },
  ], [
    ["bufIndexWrap"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldyYXBJbmRleChfYnVmbnVtLCBfaW4pOz4KCX0=",
    function (_bufnum, _in) {
      return sc.WrapIndex(_bufnum, _in);
    },
  ], [
    ["bufRateScale"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmUmF0ZVNjYWxlKF9idWZudW0pOz4KCX0=",
    function (_bufnum) {
      return sc.BufRateScale(_bufnum);
    },
  ], [
    ["bufSampleRate"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmU2FtcGxlUmF0ZShfYnVmbnVtKTs+Cgl9",
    function (_bufnum) {
      return sc.BufSampleRate(_bufnum);
    },
  ], [
    ["bufWr"],
    ["bufnum", "phase", "loop", "inputList"],
    "eyA6YnVmbnVtIDpwaGFzZSA6bG9vcCA6aW5wdXRMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmV3IoX2J1Zm51bSwgX3BoYXNlLCBfbG9vcCwgX2lucHV0TGlzdCk7PgoJfQ==",
    function (_bufnum, _phase, _loop, _inputList) {
      return sc.BufWr(_bufnum, _phase, _loop, _inputList);
    },
  ], [
    ["clearBuf"],
    ["buf"],
    "eyA6YnVmIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ2xlYXJCdWYoX2J1Zik7PgoJfQ==",
    function (_buf) {
      return sc.ClearBuf(_buf);
    },
  ], [
    ["coinGate"],
    ["prob", "in"],
    "eyA6cHJvYiA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db2luR2F0ZShfcHJvYiwgX2luKTs+Cgl9",
    function (_prob, _in) {
      return sc.CoinGate(_prob, _in);
    },
  ], [
    ["crackle"],
    ["chaosParam"],
    "eyA6Y2hhb3NQYXJhbSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNyYWNrbGUoX2NoYW9zUGFyYW0pOz4KCX0=",
    function (_chaosParam) {
      return sc.Crackle(_chaosParam);
    },
  ], [
    ["cuspL"],
    ["freq", "a", "b", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DdXNwTChfZnJlcSwgX2EsIF9iLCBfeGkpOz4KCX0=",
    function (_freq, _a, _b, _xi) {
      return sc.CuspL(_freq, _a, _b, _xi);
    },
  ], [
    ["cuspN"],
    ["freq", "a", "b", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DdXNwTihfZnJlcSwgX2EsIF9iLCBfeGkpOz4KCX0=",
    function (_freq, _a, _b, _xi) {
      return sc.CuspN(_freq, _a, _b, _xi);
    },
  ], [
    ["dbrown"],
    ["length", "lo", "hi", "step"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgOnN0ZXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYnJvd24oX2xlbmd0aCwgX2xvLCBfaGksIF9zdGVwKTs+Cgl9",
    function (_length, _lo, _hi, _step) {
      return sc.Dbrown(_length, _lo, _hi, _step);
    },
  ], [
    ["dbufrd"],
    ["bufnum", "phase", "loop"],
    "eyA6YnVmbnVtIDpwaGFzZSA6bG9vcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRidWZyZChfYnVmbnVtLCBfcGhhc2UsIF9sb29wKTs+Cgl9",
    function (_bufnum, _phase, _loop) {
      return sc.Dbufrd(_bufnum, _phase, _loop);
    },
  ], [
    ["dbufwr"],
    ["bufnum", "phase", "input", "loop"],
    "eyA6YnVmbnVtIDpwaGFzZSA6aW5wdXQgOmxvb3AgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYnVmd3IoX2J1Zm51bSwgX3BoYXNlLCBfaW5wdXQsIF9sb29wKTs+Cgl9",
    function (_bufnum, _phase, _input, _loop) {
      return sc.Dbufwr(_bufnum, _phase, _input, _loop);
    },
  ], [
    ["dc"],
    ["in"],
    "eyA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EYyhfaW4pOz4KCX0=",
    function (_in) {
      return sc.Dc(_in);
    },
  ], [
    ["ddup"],
    ["n", "in"],
    "eyA6biA6aW4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZHVwKF9uLCBfaW4pOz4KCX0=",
    function (_n, _in) {
      return sc.Ddup(_n, _in);
    },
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
  ], [
    ["dgeom"],
    ["start", "grow", "length"],
    "eyA6c3RhcnQgOmdyb3cgOmxlbmd0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRnZW9tKF9zdGFydCwgX2dyb3csIF9sZW5ndGgpOz4KCX0=",
    function (_start, _grow, _length) {
      return sc.Dgeom(_start, _grow, _length);
    },
  ], [
    ["dibrown"],
    ["length", "lo", "hi", "step"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgOnN0ZXAgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaWJyb3duKF9sZW5ndGgsIF9sbywgX2hpLCBfc3RlcCk7PgoJfQ==",
    function (_length, _lo, _hi, _step) {
      return sc.Dibrown(_length, _lo, _hi, _step);
    },
  ], [
    ["diwhite"],
    ["length", "lo", "hi"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaXdoaXRlKF9sZW5ndGgsIF9sbywgX2hpKTs+Cgl9",
    function (_length, _lo, _hi) {
      return sc.Diwhite(_length, _lo, _hi);
    },
  ], [
    ["drand"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRyYW5kKF9yZXBlYXRzLCBfbGlzdCk7PgoJfQ==",
    function (_repeats, _list) {
      return sc.Drand(_repeats, _list);
    },
  ], [
    ["dseq"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXEoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    function (_repeats, _list) {
      return sc.Dseq(_repeats, _list);
    },
  ], [
    ["dser"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXIoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    function (_repeats, _list) {
      return sc.Dser(_repeats, _list);
    },
  ], [
    ["dseries"],
    ["length", "start", "step"],
    "eyA6bGVuZ3RoIDpzdGFydCA6c3RlcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzZXJpZXMoX2xlbmd0aCwgX3N0YXJ0LCBfc3RlcCk7PgoJfQ==",
    function (_length, _start, _step) {
      return sc.Dseries(_length, _start, _step);
    },
  ], [
    ["dshuf"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRzaHVmKF9yZXBlYXRzLCBfbGlzdCk7PgoJfQ==",
    function (_repeats, _list) {
      return sc.Dshuf(_repeats, _list);
    },
  ], [
    ["durationGate"],
    ["dur"],
    "eyA6ZHVyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRHVyYXRpb25HYXRlKF9kdXIpOz4KCX0=",
    function (_dur) {
      return sc.DurationGate(_dur);
    },
  ], [
    ["dust"],
    ["density"],
    "eyA6ZGVuc2l0eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR1c3QoX2RlbnNpdHkpOz4KCX0=",
    function (_density) {
      return sc.Dust(_density);
    },
  ], [
    ["dust2"],
    ["density"],
    "eyA6ZGVuc2l0eSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR1c3QyKF9kZW5zaXR5KTs+Cgl9",
    function (_density) {
      return sc.Dust2(_density);
    },
  ], [
    ["duty"],
    ["dur", "reset", "level"],
    "eyA6ZHVyIDpyZXNldCA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EdXR5KF9kdXIsIF9yZXNldCwgMCwgX2xldmVsKTs+Cgl9",
    function (_dur, _reset, _level) {
      return sc.Duty(_dur, _reset, 0, _level);
    },
  ], [
    ["dwhite"],
    ["length", "lo", "hi"],
    "eyA6bGVuZ3RoIDpsbyA6aGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ed2hpdGUoX2xlbmd0aCwgX2xvLCBfaGkpOz4KCX0=",
    function (_length, _lo, _hi) {
      return sc.Dwhite(_length, _lo, _hi);
    },
  ], [
    ["dwrand"],
    ["repeats", "weights", "list"],
    "eyA6cmVwZWF0cyA6d2VpZ2h0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR3cmFuZChfcmVwZWF0cywgX3dlaWdodHMsIF9saXN0KTs+Cgl9",
    function (_repeats, _weights, _list) {
      return sc.Dwrand(_repeats, _weights, _list);
    },
  ], [
    ["dxrand"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR4cmFuZChfcmVwZWF0cywgX2xpc3QpOz4KCX0=",
    function (_repeats, _list) {
      return sc.Dxrand(_repeats, _list);
    },
  ], [
    ["envGen"],
    ["gate", "levelScale", "levelBias", "timeScale", "doneAction", "envelope"],
    "eyA6Z2F0ZSA6bGV2ZWxTY2FsZSA6bGV2ZWxCaWFzIDp0aW1lU2NhbGUgOmRvbmVBY3Rpb24gOmVudmVsb3BlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRW52R2VuKF9nYXRlLCBfbGV2ZWxTY2FsZSwgX2xldmVsQmlhcywgX3RpbWVTY2FsZSwgX2RvbmVBY3Rpb24sIF9lbnZlbG9wZSk7PgoJfQ==",
    function (
      _gate,
      _levelScale,
      _levelBias,
      _timeScale,
      _doneAction,
      _envelope,
    ) {
      return sc.EnvGen(
        _gate,
        _levelScale,
        _levelBias,
        _timeScale,
        _doneAction,
        _envelope,
      );
    },
  ], [
    ["envTrapezoid"],
    ["trig", "dur", "shape", "skew"],
    "eyA6dHJpZyA6ZHVyIDpzaGFwZSA6c2tldyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkVudlRyYXBlem9pZChfdHJpZywgX2R1ciwgX3NoYXBlLCBfc2tldyk7PgoJfQ==",
    function (_trig, _dur, _shape, _skew) {
      return sc.EnvTrapezoid(_trig, _dur, _shape, _skew);
    },
  ], [
    ["expRand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRXhwUmFuZChfbG8sIF9oaSk7PgoJfQ==",
    function (_lo, _hi) {
      return sc.ExpRand(_lo, _hi);
    },
  ], [
    ["fSinOsc"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRlNpbk9zYyhfZnJlcSwgX2lwaGFzZSk7PgoJfQ==",
    function (_freq, _iphase) {
      return sc.FSinOsc(_freq, _iphase);
    },
  ], [
    ["fbSineC"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVDKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      return sc.FbSineC(_freq, _im, _fb, _a, _c, _xi, _yi);
    },
  ], [
    ["fbSineL"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVMKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      return sc.FbSineL(_freq, _im, _fb, _a, _c, _xi, _yi);
    },
  ], [
    ["fbSineN"],
    ["freq", "im", "fb", "a", "c", "xi", "yi"],
    "eyA6ZnJlcSA6aW0gOmZiIDphIDpjIDp4aSA6eWkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GYlNpbmVOKF9mcmVxLCBfaW0sIF9mYiwgX2EsIF9jLCBfeGksIF95aSk7PgoJfQ==",
    function (_freq, _im, _fb, _a, _c, _xi, _yi) {
      return sc.FbSineN(_freq, _im, _fb, _a, _c, _xi, _yi);
    },
  ], [
    ["fft"],
    ["buffer", "in", "hop", "wintype", "active", "winsize"],
    "eyA6YnVmZmVyIDppbiA6aG9wIDp3aW50eXBlIDphY3RpdmUgOndpbnNpemUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GZnQoX2J1ZmZlciwgX2luLCBfaG9wLCBfd2ludHlwZSwgX2FjdGl2ZSwgX3dpbnNpemUpOz4KCX0=",
    function (_buffer, _in, _hop, _wintype, _active, _winsize) {
      return sc.Fft(_buffer, _in, _hop, _wintype, _active, _winsize);
    },
  ], [
    ["formant"],
    ["fundfreq", "formfreq", "bwfreq"],
    "eyA6ZnVuZGZyZXEgOmZvcm1mcmVxIDpid2ZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb3JtYW50KF9mdW5kZnJlcSwgX2Zvcm1mcmVxLCBfYndmcmVxKTs+Cgl9",
    function (_fundfreq, _formfreq, _bwfreq) {
      return sc.Formant(_fundfreq, _formfreq, _bwfreq);
    },
  ], [
    ["freeSelfWhenDone"],
    ["src"],
    "eyA6c3JjIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJlZVNlbGZXaGVuRG9uZShfc3JjKTs+Cgl9",
    function (_src) {
      return sc.FreeSelfWhenDone(_src);
    },
  ], [
    ["gbmanL"],
    ["freq", "xi", "yi"],
    "eyA6ZnJlcSA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2JtYW5MKF9mcmVxLCBfeGksIF95aSk7PgoJfQ==",
    function (_freq, _xi, _yi) {
      return sc.GbmanL(_freq, _xi, _yi);
    },
  ], [
    ["gbmanN"],
    ["freq", "xi", "yi"],
    "eyA6ZnJlcSA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR2JtYW5OKF9mcmVxLCBfeGksIF95aSk7PgoJfQ==",
    function (_freq, _xi, _yi) {
      return sc.GbmanN(_freq, _xi, _yi);
    },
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
  ], [
    ["henonC"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25DKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    function (_freq, _a, _b, _x0, _x1) {
      return sc.HenonC(_freq, _a, _b, _x0, _x1);
    },
  ], [
    ["henonL"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25MKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    function (_freq, _a, _b, _x0, _x1) {
      return sc.HenonL(_freq, _a, _b, _x0, _x1);
    },
  ], [
    ["henonN"],
    ["freq", "a", "b", "x0", "x1"],
    "eyA6ZnJlcSA6YSA6YiA6eDAgOngxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSGVub25OKF9mcmVxLCBfYSwgX2IsIF94MCwgX3gxKTs+Cgl9",
    function (_freq, _a, _b, _x0, _x1) {
      return sc.HenonN(_freq, _a, _b, _x0, _x1);
    },
  ], [
    ["iRand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSVJhbmQoX2xvLCBfaGkpOz4KCX0=",
    function (_lo, _hi) {
      return sc.IRand(_lo, _hi);
    },
  ], [
    ["ifft"],
    ["buffer", "wintype", "winsize"],
    "eyA6YnVmZmVyIDp3aW50eXBlIDp3aW5zaXplIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSWZmdChfYnVmZmVyLCBfd2ludHlwZSwgX3dpbnNpemUpOz4KCX0=",
    function (_buffer, _wintype, _winsize) {
      return sc.Ifft(_buffer, _wintype, _winsize);
    },
  ], [
    ["impulse"],
    ["freq", "phase"],
    "eyA6ZnJlcSA6cGhhc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JbXB1bHNlKF9mcmVxLCBfcGhhc2UpOz4KCX0=",
    function (_freq, _phase) {
      return sc.Impulse(_freq, _phase);
    },
  ], [
    ["indexInBetween"],
    ["bufnum", "in"],
    "eyA6YnVmbnVtIDppbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluZGV4SW5CZXR3ZWVuKF9idWZudW0sIF9pbik7PgoJfQ==",
    function (_bufnum, _in) {
      return sc.IndexInBetween(_bufnum, _in);
    },
  ], [
    ["keyState"],
    ["keycode", "minval", "maxval", "lag"],
    "eyA6a2V5Y29kZSA6bWludmFsIDptYXh2YWwgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLktleVN0YXRlKF9rZXljb2RlLCBfbWludmFsLCBfbWF4dmFsLCBfbGFnKTs+Cgl9",
    function (_keycode, _minval, _maxval, _lag) {
      return sc.KeyState(_keycode, _minval, _maxval, _lag);
    },
  ], [
    ["klang"],
    ["freqscale", "freqoffset", "specificationsListRef"],
    "eyA6ZnJlcXNjYWxlIDpmcmVxb2Zmc2V0IDpzcGVjaWZpY2F0aW9uc0xpc3RSZWYgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5LbGFuZyhfZnJlcXNjYWxlLCBfZnJlcW9mZnNldCwgX3NwZWNpZmljYXRpb25zTGlzdFJlZik7PgoJfQ==",
    function (_freqscale, _freqoffset, _specificationsListRef) {
      return sc.Klang(_freqscale, _freqoffset, _specificationsListRef);
    },
  ], [
    ["latoocarfianC"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuQyhfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    function (_freq, _a, _b, _c, _d, _xi, _yi) {
      return sc.LatoocarfianC(_freq, _a, _b, _c, _d, _xi, _yi);
    },
  ], [
    ["latoocarfianL"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuTChfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    function (_freq, _a, _b, _c, _d, _xi, _yi) {
      return sc.LatoocarfianL(_freq, _a, _b, _c, _d, _xi, _yi);
    },
  ], [
    ["latoocarfianN"],
    ["freq", "a", "b", "c", "d", "xi", "yi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6ZCA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGF0b29jYXJmaWFuTihfZnJlcSwgX2EsIF9iLCBfYywgX2QsIF94aSwgX3lpKTs+Cgl9",
    function (_freq, _a, _b, _c, _d, _xi, _yi) {
      return sc.LatoocarfianN(_freq, _a, _b, _c, _d, _xi, _yi);
    },
  ], [
    ["lfClipNoise"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmQ2xpcE5vaXNlKF9mcmVxKTs+Cgl9",
    function (_freq) {
      return sc.LfClipNoise(_freq);
    },
  ], [
    ["lfCub"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZDdWIoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    function (_freq, _iphase) {
      return sc.LfCub(_freq, _iphase);
    },
  ], [
    ["lfGauss"],
    ["duration", "width", "iphase", "loop", "doneAction"],
    "eyA6ZHVyYXRpb24gOndpZHRoIDppcGhhc2UgOmxvb3AgOmRvbmVBY3Rpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZkdhdXNzKF9kdXJhdGlvbiwgX3dpZHRoLCBfaXBoYXNlLCBfbG9vcCwgX2RvbmVBY3Rpb24pOz4KCX0=",
    function (_duration, _width, _iphase, _loop, _doneAction) {
      return sc.LfGauss(_duration, _width, _iphase, _loop, _doneAction);
    },
  ], [
    ["lfNoise0"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UwKF9mcmVxKTs+Cgl9",
    function (_freq) {
      return sc.LfNoise0(_freq);
    },
  ], [
    ["lfNoise1"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UxKF9mcmVxKTs+Cgl9",
    function (_freq) {
      return sc.LfNoise1(_freq);
    },
  ], [
    ["lfNoise2"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmTm9pc2UyKF9mcmVxKTs+Cgl9",
    function (_freq) {
      return sc.LfNoise2(_freq);
    },
  ], [
    ["lfPar"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZQYXIoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    function (_freq, _iphase) {
      return sc.LfPar(_freq, _iphase);
    },
  ], [
    ["lfPulse"],
    ["freq", "iphase", "width"],
    "eyA6ZnJlcSA6aXBoYXNlIDp3aWR0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmUHVsc2UoX2ZyZXEsIF9pcGhhc2UsIF93aWR0aCk7PgoJfQ==",
    function (_freq, _iphase, _width) {
      return sc.LfPulse(_freq, _iphase, _width);
    },
  ], [
    ["lfSaw"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZTYXcoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    function (_freq, _iphase) {
      return sc.LfSaw(_freq, _iphase);
    },
  ], [
    ["lfTri"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZUcmkoX2ZyZXEsIF9pcGhhc2UpOz4KCX0=",
    function (_freq, _iphase) {
      return sc.LfTri(_freq, _iphase);
    },
  ], [
    ["lfdClipNoise"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZENsaXBOb2lzZShfZnJlcSk7PgoJfQ==",
    function (_freq) {
      return sc.LfdClipNoise(_freq);
    },
  ], [
    ["lfdNoise0"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMChfZnJlcSk7PgoJfQ==",
    function (_freq) {
      return sc.LfdNoise0(_freq);
    },
  ], [
    ["lfdNoise1"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMShfZnJlcSk7PgoJfQ==",
    function (_freq) {
      return sc.LfdNoise1(_freq);
    },
  ], [
    ["lfdNoise3"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxmZE5vaXNlMyhfZnJlcSk7PgoJfQ==",
    function (_freq) {
      return sc.LfdNoise3(_freq);
    },
  ], [
    ["linCongC"],
    ["freq", "a", "c", "m", "xi"],
    "eyA6ZnJlcSA6YSA6YyA6bSA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5Db25nQyhfZnJlcSwgX2EsIF9jLCBfbSwgX3hpKTs+Cgl9",
    function (_freq, _a, _c, _m, _xi) {
      return sc.LinCongC(_freq, _a, _c, _m, _xi);
    },
  ], [
    ["linRand"],
    ["lo", "hi", "minmax"],
    "eyA6bG8gOmhpIDptaW5tYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5SYW5kKF9sbywgX2hpLCBfbWlubWF4KTs+Cgl9",
    function (_lo, _hi, _minmax) {
      return sc.LinRand(_lo, _hi, _minmax);
    },
  ], [
    ["linen"],
    ["gate", "attackTime", "susLevel", "releaseTime", "doneAction"],
    "eyA6Z2F0ZSA6YXR0YWNrVGltZSA6c3VzTGV2ZWwgOnJlbGVhc2VUaW1lIDpkb25lQWN0aW9uIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluZW4oX2dhdGUsIF9hdHRhY2tUaW1lLCBfc3VzTGV2ZWwsIF9yZWxlYXNlVGltZSwgX2RvbmVBY3Rpb24pOz4KCX0=",
    function (_gate, _attackTime, _susLevel, _releaseTime, _doneAction) {
      return sc.Linen(_gate, _attackTime, _susLevel, _releaseTime, _doneAction);
    },
  ], [
    ["localOut"],
    ["channelsList"],
    "eyA6Y2hhbm5lbHNMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTG9jYWxPdXQoX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    function (_channelsList) {
      return sc.LocalOut(_channelsList);
    },
  ], [
    ["logistic"],
    ["chaosParam", "freq", "init"],
    "eyA6Y2hhb3NQYXJhbSA6ZnJlcSA6aW5pdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZ2lzdGljKF9jaGFvc1BhcmFtLCBfZnJlcSwgX2luaXQpOz4KCX0=",
    function (_chaosParam, _freq, _init) {
      return sc.Logistic(_chaosParam, _freq, _init);
    },
  ], [
    ["lorenzL"],
    ["freq", "s", "r", "b", "h", "xi", "yi", "zi"],
    "eyA6ZnJlcSA6cyA6ciA6YiA6aCA6eGkgOnlpIDp6aSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvcmVuekwoX2ZyZXEsIF9zLCBfciwgX2IsIF9oLCBfeGksIF95aSwgX3ppKTs+Cgl9",
    function (_freq, _s, _r, _b, _h, _xi, _yi, _zi) {
      return sc.LorenzL(_freq, _s, _r, _b, _h, _xi, _yi, _zi);
    },
  ], [
    ["maxLocalBufs"],
    ["count"],
    "eyA6Y291bnQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYXhMb2NhbEJ1ZnMoX2NvdW50KTs+Cgl9",
    function (_count) {
      return sc.MaxLocalBufs(_count);
    },
  ], [
    ["mouseButton"],
    ["minval", "maxval", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlQnV0dG9uKF9taW52YWwsIF9tYXh2YWwsIF9sYWcpOz4KCX0=",
    function (_minval, _maxval, _lag) {
      return sc.MouseButton(_minval, _maxval, _lag);
    },
  ], [
    ["mouseX"],
    ["minval", "maxval", "warp", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOndhcnAgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlWChfbWludmFsLCBfbWF4dmFsLCBfd2FycCwgX2xhZyk7PgoJfQ==",
    function (_minval, _maxval, _warp, _lag) {
      return sc.MouseX(_minval, _maxval, _warp, _lag);
    },
  ], [
    ["mouseY"],
    ["minval", "maxval", "warp", "lag"],
    "eyA6bWludmFsIDptYXh2YWwgOndhcnAgOmxhZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1vdXNlWShfbWludmFsLCBfbWF4dmFsLCBfd2FycCwgX2xhZyk7PgoJfQ==",
    function (_minval, _maxval, _warp, _lag) {
      return sc.MouseY(_minval, _maxval, _warp, _lag);
    },
  ], [
    ["multiplexer"],
    ["selector", "inputList"],
    "eyA6c2VsZWN0b3IgOmlucHV0TGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk11bHRpcGxleGVyKF9zZWxlY3RvciwgX2lucHV0TGlzdCk7PgoJfQ==",
    function (_selector, _inputList) {
      return sc.Multiplexer(_selector, _inputList);
    },
  ], [
    ["nRand"],
    ["lo", "hi", "n"],
    "eyA6bG8gOmhpIDpuIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTlJhbmQoX2xvLCBfaGksIF9uKTs+Cgl9",
    function (_lo, _hi, _n) {
      return sc.NRand(_lo, _hi, _n);
    },
  ], [
    ["offsetOut"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PZmZzZXRPdXQoX2J1cywgX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    function (_bus, _channelsList) {
      return sc.OffsetOut(_bus, _channelsList);
    },
  ], [
    ["osc"],
    ["bufnum", "freq", "phase"],
    "eyA6YnVmbnVtIDpmcmVxIDpwaGFzZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk9zYyhfYnVmbnVtLCBfZnJlcSwgX3BoYXNlKTs+Cgl9",
    function (_bufnum, _freq, _phase) {
      return sc.Osc(_bufnum, _freq, _phase);
    },
  ], [
    ["out"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5PdXQoX2J1cywgX2NoYW5uZWxzTGlzdCk7PgoJfQ==",
    function (_bus, _channelsList) {
      return sc.Out(_bus, _channelsList);
    },
  ], [
    ["phasor"],
    ["trig", "rate", "start", "end", "resetPos"],
    "eyA6dHJpZyA6cmF0ZSA6c3RhcnQgOmVuZCA6cmVzZXRQb3MgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QaGFzb3IoX3RyaWcsIF9yYXRlLCBfc3RhcnQsIF9lbmQsIF9yZXNldFBvcyk7PgoJfQ==",
    function (_trig, _rate, _start, _end, _resetPos) {
      return sc.Phasor(_trig, _rate, _start, _end, _resetPos);
    },
  ], [
    ["pulse"],
    ["freq", "width"],
    "eyA6ZnJlcSA6d2lkdGggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QdWxzZShfZnJlcSwgX3dpZHRoKTs+Cgl9",
    function (_freq, _width) {
      return sc.Pulse(_freq, _width);
    },
  ], [
    ["pulseCount"],
    ["trig", "reset"],
    "eyA6dHJpZyA6cmVzZXQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QdWxzZUNvdW50KF90cmlnLCBfcmVzZXQpOz4KCX0=",
    function (_trig, _reset) {
      return sc.PulseCount(_trig, _reset);
    },
  ], [
    ["pulseDivider"],
    ["trig", "div", "start"],
    "eyA6dHJpZyA6ZGl2IDpzdGFydCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlB1bHNlRGl2aWRlcihfdHJpZywgX2RpdiwgX3N0YXJ0KTs+Cgl9",
    function (_trig, _div, _start) {
      return sc.PulseDivider(_trig, _div, _start);
    },
  ], [
    ["pvBinScramble"],
    ["buffer", "wipe", "width", "trig"],
    "eyA6YnVmZmVyIDp3aXBlIDp3aWR0aCA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlB2QmluU2NyYW1ibGUoX2J1ZmZlciwgX3dpcGUsIF93aWR0aCwgX3RyaWcpOz4KCX0=",
    function (_buffer, _wipe, _width, _trig) {
      return sc.PvBinScramble(_buffer, _wipe, _width, _trig);
    },
  ], [
    ["pvDiffuser"],
    ["buffer", "trig"],
    "eyA6YnVmZmVyIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUHZEaWZmdXNlcihfYnVmZmVyLCBfdHJpZyk7PgoJfQ==",
    function (_buffer, _trig) {
      return sc.PvDiffuser(_buffer, _trig);
    },
  ], [
    ["pvRandComb"],
    ["buffer", "wipe", "trig"],
    "eyA6YnVmZmVyIDp3aXBlIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUHZSYW5kQ29tYihfYnVmZmVyLCBfd2lwZSwgX3RyaWcpOz4KCX0=",
    function (_buffer, _wipe, _trig) {
      return sc.PvRandComb(_buffer, _wipe, _trig);
    },
  ], [
    ["quadC"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkQyhfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    function (_freq, _a, _b, _c, _xi) {
      return sc.QuadC(_freq, _a, _b, _c, _xi);
    },
  ], [
    ["quadL"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkTChfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    function (_freq, _a, _b, _c, _xi) {
      return sc.QuadL(_freq, _a, _b, _c, _xi);
    },
  ], [
    ["quadN"],
    ["freq", "a", "b", "c", "xi"],
    "eyA6ZnJlcSA6YSA6YiA6YyA6eGkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5RdWFkTihfZnJlcSwgX2EsIF9iLCBfYywgX3hpKTs+Cgl9",
    function (_freq, _a, _b, _c, _xi) {
      return sc.QuadN(_freq, _a, _b, _c, _xi);
    },
  ], [
    ["rand"],
    ["lo", "hi"],
    "eyA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmFuZChfbG8sIF9oaSk7PgoJfQ==",
    function (_lo, _hi) {
      return sc.Rand(_lo, _hi);
    },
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
  ], [
    ["replaceOut"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SZXBsYWNlT3V0KF9idXMsIF9jaGFubmVsc0xpc3QpOz4KCX0=",
    function (_bus, _channelsList) {
      return sc.ReplaceOut(_bus, _channelsList);
    },
  ], [
    ["rotate2"],
    ["x", "y", "pos"],
    "eyA6eCA6eSA6cG9zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUm90YXRlMihfeCwgX3ksIF9wb3MpOz4KCX0=",
    function (_x, _y, _pos) {
      return sc.Rotate2(_x, _y, _pos);
    },
  ], [
    ["samplerIndex"],
    ["bufNum", "size", "mnn"],
    "eyA6YnVmTnVtIDpzaXplIDptbm4gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TYW1wbGVySW5kZXgoX2J1Zk51bSwgX3NpemUsIF9tbm4pOz4KCX0=",
    function (_bufNum, _size, _mnn) {
      return sc.SamplerIndex(_bufNum, _size, _mnn);
    },
  ], [
    ["saw"],
    ["freq"],
    "eyA6ZnJlcSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNhdyhfZnJlcSk7PgoJfQ==",
    function (_freq) {
      return sc.Saw(_freq);
    },
  ], [
    ["sawDpw"],
    ["freq", "iphase"],
    "eyA6ZnJlcSA6aXBoYXNlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2F3RHB3KF9mcmVxLCBfaXBoYXNlKTs+Cgl9",
    function (_freq, _iphase) {
      return sc.SawDpw(_freq, _iphase);
    },
  ], [
    ["selectT"],
    ["which", "array"],
    "eyA6d2hpY2ggOmFycmF5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2VsZWN0KF93aGljaCwgX2FycmF5KTs+Cgl9",
    function (_which, _array) {
      return sc.Select(_which, _array);
    },
  ], [
    ["setBuf"],
    ["buf", "offset", "length", "array"],
    "eyA6YnVmIDpvZmZzZXQgOmxlbmd0aCA6YXJyYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TZXRCdWYoX2J1ZiwgX29mZnNldCwgX2xlbmd0aCwgX2FycmF5KTs+Cgl9",
    function (_buf, _offset, _length, _array) {
      return sc.SetBuf(_buf, _offset, _length, _array);
    },
  ], [
    ["setResetFf"],
    ["trig", "reset"],
    "eyA6dHJpZyA6cmVzZXQgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TZXRSZXNldEZmKF90cmlnLCBfcmVzZXQpOz4KCX0=",
    function (_trig, _reset) {
      return sc.SetResetFf(_trig, _reset);
    },
  ], [
    ["sinOsc"],
    ["freq", "phase"],
    "eyA6ZnJlcSA6cGhhc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaW5Pc2MoX2ZyZXEsIF9waGFzZSk7PgoJfQ==",
    function (_freq, _phase) {
      return sc.SinOsc(_freq, _phase);
    },
  ], [
    ["sinOscFb"],
    ["freq", "feedback"],
    "eyA6ZnJlcSA6ZmVlZGJhY2sgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaW5Pc2NGYihfZnJlcSwgX2ZlZWRiYWNrKTs+Cgl9",
    function (_freq, _feedback) {
      return sc.SinOscFb(_freq, _feedback);
    },
  ], [
    ["standardL"],
    ["freq", "k", "xi", "yi"],
    "eyA6ZnJlcSA6ayA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3RhbmRhcmRMKF9mcmVxLCBfaywgX3hpLCBfeWkpOz4KCX0=",
    function (_freq, _k, _xi, _yi) {
      return sc.StandardL(_freq, _k, _xi, _yi);
    },
  ], [
    ["standardN"],
    ["freq", "k", "xi", "yi"],
    "eyA6ZnJlcSA6ayA6eGkgOnlpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3RhbmRhcmROKF9mcmVxLCBfaywgX3hpLCBfeWkpOz4KCX0=",
    function (_freq, _k, _xi, _yi) {
      return sc.StandardN(_freq, _k, _xi, _yi);
    },
  ], [
    ["stepper"],
    ["trig", "reset", "min", "max", "step", "resetval"],
    "eyA6dHJpZyA6cmVzZXQgOm1pbiA6bWF4IDpzdGVwIDpyZXNldHZhbCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN0ZXBwZXIoX3RyaWcsIF9yZXNldCwgX21pbiwgX21heCwgX3N0ZXAsIF9yZXNldHZhbCk7PgoJfQ==",
    function (_trig, _reset, _min, _max, _step, _resetval) {
      return sc.Stepper(_trig, _reset, _min, _max, _step, _resetval);
    },
  ], [
    ["sweep"],
    ["trig", "rate"],
    "eyA6dHJpZyA6cmF0ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN3ZWVwKF90cmlnLCBfcmF0ZSk7PgoJfQ==",
    function (_trig, _rate) {
      return sc.Sweep(_trig, _rate);
    },
  ], [
    ["syncSaw"],
    ["syncFreq", "sawFreq"],
    "eyA6c3luY0ZyZXEgOnNhd0ZyZXEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TeW5jU2F3KF9zeW5jRnJlcSwgX3Nhd0ZyZXEpOz4KCX0=",
    function (_syncFreq, _sawFreq) {
      return sc.SyncSaw(_syncFreq, _sawFreq);
    },
  ], [
    ["tDuty"],
    ["dur", "reset", "level"],
    "eyA6ZHVyIDpyZXNldCA6bGV2ZWwgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5URHV0eShfZHVyLCBfcmVzZXQsIDAsIF9sZXZlbCwgMCk7PgoJfQ==",
    function (_dur, _reset, _level) {
      return sc.TDuty(_dur, _reset, 0, _level, 0);
    },
  ], [
    ["tExpRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVEV4cFJhbmQoX2xvLCBfaGksIF90cmlnKTs+Cgl9",
    function (_lo, _hi, _trig) {
      return sc.TExpRand(_lo, _hi, _trig);
    },
  ], [
    ["tRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVFJhbmQoX2xvLCBfaGksIF90cmlnKTs+Cgl9",
    function (_lo, _hi, _trig) {
      return sc.TRand(_lo, _hi, _trig);
    },
  ], [
    ["tiRand"],
    ["lo", "hi", "trig"],
    "eyA6bG8gOmhpIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVGlSYW5kKF9sbywgX2hpLCBfdHJpZyk7PgoJfQ==",
    function (_lo, _hi, _trig) {
      return sc.TiRand(_lo, _hi, _trig);
    },
  ], [
    ["timer"],
    ["trig"],
    "eyA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRpbWVyKF90cmlnKTs+Cgl9",
    function (_trig) {
      return sc.Timer(_trig);
    },
  ], [
    ["toggleFf"],
    ["trig"],
    "eyA6dHJpZyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRvZ2dsZUZmKF90cmlnKTs+Cgl9",
    function (_trig) {
      return sc.ToggleFf(_trig);
    },
  ], [
    ["varSaw"],
    ["freq", "iphase", "width"],
    "eyA6ZnJlcSA6aXBoYXNlIDp3aWR0aCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlZhclNhdyhfZnJlcSwgX2lwaGFzZSwgX3dpZHRoKTs+Cgl9",
    function (_freq, _iphase, _width) {
      return sc.VarSaw(_freq, _iphase, _width);
    },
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
  ]],
);
_declareMethodList_3(["Float", "Fraction", "Integer", "List"], "UgenBindings", [
  [
    ["bufRd"],
    ["numChan", "bufnum", "phase", "loop", "interpolation"],
    "eyA6bnVtQ2hhbiA6YnVmbnVtIDpwaGFzZSA6bG9vcCA6aW50ZXJwb2xhdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJ1ZlJkKF9udW1DaGFuLCBfYnVmbnVtLCBfcGhhc2UsIF9sb29wLCBfaW50ZXJwb2xhdGlvbik7PgoJfQ==",
    function (_numChan, _bufnum, _phase, _loop, _interpolation) {
      return sc.BufRd(_numChan, _bufnum, _phase, _loop, _interpolation);
    },
  ],
  [
    ["busIn"],
    ["numChan", "bus"],
    "eyA6bnVtQ2hhbiA6YnVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSW4oX251bUNoYW4sIF9idXMpOz4KCX0=",
    function (_numChan, _bus) {
      return sc.In(_numChan, _bus);
    },
  ],
  [
    ["decodeB2"],
    ["numChan", "w", "x", "y", "orientation"],
    "eyA6bnVtQ2hhbiA6dyA6eCA6eSA6b3JpZW50YXRpb24gfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWNvZGVCMihfbnVtQ2hhbiwgX3csIF94LCBfeSwgX29yaWVudGF0aW9uKTs+Cgl9",
    function (_numChan, _w, _x, _y, _orientation) {
      return sc.DecodeB2(_numChan, _w, _x, _y, _orientation);
    },
  ],
  [
    ["demultiplexer"],
    ["numChannels", "input", "selector"],
    "eyA6bnVtQ2hhbm5lbHMgOmlucHV0IDpzZWxlY3RvciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlbXVsdGlwbGV4ZXIoX251bUNoYW5uZWxzLCBfaW5wdXQsIF9zZWxlY3Rvcik7PgoJfQ==",
    function (_numChannels, _input, _selector) {
      return sc.Demultiplexer(_numChannels, _input, _selector);
    },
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
  ],
  [
    ["grainSin"],
    ["numChan", "trigger", "dur", "freq", "pan", "envbufnum", "maxGrains"],
    "eyA6bnVtQ2hhbiA6dHJpZ2dlciA6ZHVyIDpmcmVxIDpwYW4gOmVudmJ1Zm51bSA6bWF4R3JhaW5zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuR3JhaW5TaW4oX251bUNoYW4sIF90cmlnZ2VyLCBfZHVyLCBfZnJlcSwgX3BhbiwgX2VudmJ1Zm51bSwgX21heEdyYWlucyk7PgoJfQ==",
    function (_numChan, _trigger, _dur, _freq, _pan, _envbufnum, _maxGrains) {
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
  ],
  [
    ["inFeedback"],
    ["numChan", "bus"],
    "eyA6bnVtQ2hhbiA6YnVzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuSW5GZWVkYmFjayhfbnVtQ2hhbiwgX2J1cyk7PgoJfQ==",
    function (_numChan, _bus) {
      return sc.InFeedback(_numChan, _bus);
    },
  ],
  [
    ["localBuf"],
    ["numChannels", "numFrames"],
    "eyA6bnVtQ2hhbm5lbHMgOm51bUZyYW1lcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvY2FsQnVmKF9udW1DaGFubmVscywgX251bUZyYW1lcyk7PgoJfQ==",
    function (_numChannels, _numFrames) {
      return sc.LocalBuf(_numChannels, _numFrames);
    },
  ],
  [
    ["localIn"],
    ["numChan", "default"],
    "eyA6bnVtQ2hhbiA6ZGVmYXVsdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvY2FsSW4oX251bUNoYW4sIF9kZWZhdWx0KTs+Cgl9",
    function (_numChan, _default) {
      return sc.LocalIn(_numChan, _default);
    },
  ],
  [
    ["panAz"],
    ["numChan", "in", "pos", "level", "width", "orientation"],
    "eyA6bnVtQ2hhbiA6aW4gOnBvcyA6bGV2ZWwgOndpZHRoIDpvcmllbnRhdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBhbkF6KF9udW1DaGFuLCBfaW4sIF9wb3MsIF9sZXZlbCwgX3dpZHRoLCBfb3JpZW50YXRpb24pOz4KCX0=",
    function (_numChan, _in, _pos, _level, _width, _orientation) {
      return sc.PanAz(_numChan, _in, _pos, _level, _width, _orientation);
    },
  ],
  [
    ["playBuf"],
    ["numChan", "bufnum", "rate", "trigger", "startPos", "loop", "doneAction"],
    "eyA6bnVtQ2hhbiA6YnVmbnVtIDpyYXRlIDp0cmlnZ2VyIDpzdGFydFBvcyA6bG9vcCA6ZG9uZUFjdGlvbiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBsYXlCdWYoX251bUNoYW4sIF9idWZudW0sIF9yYXRlLCBfdHJpZ2dlciwgX3N0YXJ0UG9zLCBfbG9vcCwgX2RvbmVBY3Rpb24pOz4KCX0=",
    function (
      _numChan,
      _bufnum,
      _rate,
      _trigger,
      _startPos,
      _loop,
      _doneAction,
    ) {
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
  ],
]);
_declareMethodList_3(["List", "Ugen"], "UgenBindings", [[
  ["dswitch"],
  ["index", "list"],
  "eyA6aW5kZXggOmxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ec3dpdGNoKF9pbmRleCwgX2xpc3QpOz4KCX0=",
  function (_index, _list) {
    return sc.Dswitch(_index, _list);
  },
], [
  ["dswitch1"],
  ["index", "list"],
  "eyA6aW5kZXggOmxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Ec3dpdGNoMShfaW5kZXgsIF9saXN0KTs+Cgl9",
  function (_index, _list) {
    return sc.Dswitch1(_index, _list);
  },
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["analogFoldOsc"],
    ["freq", "amp"],
    "eyA6ZnJlcSA6YW1wIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQW5hbG9nRm9sZE9zYyhfZnJlcSwgX2FtcCk7PgoJfQ==",
    function (_freq, _amp) {
      return sc.AnalogFoldOsc(_freq, _amp);
    },
  ], [
    ["bezier"],
    ["haltAfter", "dx", "freq", "phase", "param"],
    "eyA6aGFsdEFmdGVyIDpkeCA6ZnJlcSA6cGhhc2UgOnBhcmFtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQmV6aWVyKF9oYWx0QWZ0ZXIsIF9keCwgX2ZyZXEsIF9waGFzZSwgX3BhcmFtKTs+Cgl9",
    function (_haltAfter, _dx, _freq, _phase, _param) {
      return sc.Bezier(_haltAfter, _dx, _freq, _phase, _param);
    },
  ], [
    ["crossoverDistortion"],
    ["in", "amp", "smooth"],
    "eyA6aW4gOmFtcCA6c21vb3RoIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQ3Jvc3NvdmVyRGlzdG9ydGlvbihfaW4sIF9hbXAsIF9zbW9vdGgpOz4KCX0=",
    function (_in, _amp, _smooth) {
      return sc.CrossoverDistortion(_in, _amp, _smooth);
    },
  ], [
    ["dfm1"],
    ["in", "freq", "res", "inputgain", "type", "noiselevel"],
    "eyA6aW4gOmZyZXEgOnJlcyA6aW5wdXRnYWluIDp0eXBlIDpub2lzZWxldmVsIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGZtMShfaW4sIF9mcmVxLCBfcmVzLCBfaW5wdXRnYWluLCBfdHlwZSwgX25vaXNlbGV2ZWwpOz4KCX0=",
    function (_in, _freq, _res, _inputgain, _type, _noiselevel) {
      return sc.Dfm1(_in, _freq, _res, _inputgain, _type, _noiselevel);
    },
  ], [
    ["dustRange"],
    ["iotMin", "iotMax"],
    "eyA6aW90TWluIDppb3RNYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EdXN0UmFuZ2UoX2lvdE1pbiwgX2lvdE1heCk7PgoJfQ==",
    function (_iotMin, _iotMax) {
      return sc.DustRange(_iotMin, _iotMax);
    },
  ], [
    ["dwgPluckedStiff"],
    ["freq", "amp", "gate", "pos", "c1", "c3", "inp", "release", "fB"],
    "eyA6ZnJlcSA6YW1wIDpnYXRlIDpwb3MgOmMxIDpjMyA6aW5wIDpyZWxlYXNlIDpmQiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR3Z1BsdWNrZWRTdGlmZihfZnJlcSwgX2FtcCwgX2dhdGUsIF9wb3MsIF9jMSwgX2MzLCBfaW5wLCBfcmVsZWFzZSwgX2ZCKTs+Cgl9",
    function (_freq, _amp, _gate, _pos, _c1, _c3, _inp, _release, _fB) {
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
  ], [
    ["dx7"],
    ["bufnum", "on", "off", "data", "vc", "mnn", "vel", "pw", "mw", "bc", "fc"],
    "eyA6YnVmbnVtIDpvbiA6b2ZmIDpkYXRhIDp2YyA6bW5uIDp2ZWwgOnB3IDptdyA6YmMgOmZjIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRHg3KF9idWZudW0sIF9vbiwgX29mZiwgX2RhdGEsIF92YywgX21ubiwgX3ZlbCwgX3B3LCBfbXcsIF9iYywgX2ZjKTs+Cgl9",
    function (_bufnum, _on, _off, _data, _vc, _mnn, _vel, _pw, _mw, _bc, _fc) {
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
  ], [
    ["dx7Env"],
    ["gate", "data", "r1", "r2", "r3", "r4", "l1", "l2", "l3", "l4", "ol"],
    "eyA6Z2F0ZSA6ZGF0YSA6cjEgOnIyIDpyMyA6cjQgOmwxIDpsMiA6bDMgOmw0IDpvbCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR4N0VudihfZ2F0ZSwgX2RhdGEsIF9yMSwgX3IyLCBfcjMsIF9yNCwgX2wxLCBfbDIsIF9sMywgX2w0LCBfb2wpOz4KCX0=",
    function (_gate, _data, _r1, _r2, _r3, _r4, _l1, _l2, _l3, _l4, _ol) {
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
  ], [
    ["expRandN"],
    ["numChan", "lo", "hi"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRXhwUmFuZE4oX251bUNoYW4sIF9sbywgX2hpKTs+Cgl9",
    function (_numChan, _lo, _hi) {
      return sc.ExpRandN(_numChan, _lo, _hi);
    },
  ], [
    ["fm7"],
    ["ctlMatrix", "modMatrix"],
    "eyA6Y3RsTWF0cml4IDptb2RNYXRyaXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GbTcoX2N0bE1hdHJpeCwgX21vZE1hdHJpeCk7PgoJfQ==",
    function (_ctlMatrix, _modMatrix) {
      return sc.Fm7(_ctlMatrix, _modMatrix);
    },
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
  ], [
    ["friction"],
    ["in", "friction", "spring", "damp", "mass", "beltmass"],
    "eyA6aW4gOmZyaWN0aW9uIDpzcHJpbmcgOmRhbXAgOm1hc3MgOmJlbHRtYXNzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRnJpY3Rpb24oX2luLCBfZnJpY3Rpb24sIF9zcHJpbmcsIF9kYW1wLCBfbWFzcywgX2JlbHRtYXNzKTs+Cgl9",
    function (_in, _friction, _spring, _damp, _mass, _beltmass) {
      return sc.Friction(_in, _friction, _spring, _damp, _mass, _beltmass);
    },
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
  ], [
    ["lfBrownNoise1"],
    ["freq", "dev", "dist"],
    "eyA6ZnJlcSA6ZGV2IDpkaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGZCcm93bk5vaXNlMShfZnJlcSwgX2RldiwgX2Rpc3QpOz4KCX0=",
    function (_freq, _dev, _dist) {
      return sc.LfBrownNoise1(_freq, _dev, _dist);
    },
  ], [
    ["linRandN"],
    ["numChan", "lo", "hi", "minmax"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIDptaW5tYXggfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MaW5SYW5kTihfbnVtQ2hhbiwgX2xvLCBfaGksIF9taW5tYXgpOz4KCX0=",
    function (_numChan, _lo, _hi, _minmax) {
      return sc.LinRandN(_numChan, _lo, _hi, _minmax);
    },
  ], [
    ["membraneCircle"],
    ["excitation", "tension", "loss"],
    "eyA6ZXhjaXRhdGlvbiA6dGVuc2lvbiA6bG9zcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1lbWJyYW5lQ2lyY2xlKF9leGNpdGF0aW9uLCBfdGVuc2lvbiwgX2xvc3MpOz4KCX0=",
    function (_excitation, _tension, _loss) {
      return sc.MembraneCircle(_excitation, _tension, _loss);
    },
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
  ], [
    ["moogLadder"],
    ["in", "ffreq", "res"],
    "eyA6aW4gOmZmcmVxIDpyZXMgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Nb29nTGFkZGVyKF9pbiwgX2ZmcmVxLCBfcmVzKTs+Cgl9",
    function (_in, _ffreq, _res) {
      return sc.MoogLadder(_in, _ffreq, _res);
    },
  ], [
    ["obxdFilter"],
    ["in", "cutoff", "resonance", "multimode", "bandpass", "fourpole"],
    "eyA6aW4gOmN1dG9mZiA6cmVzb25hbmNlIDptdWx0aW1vZGUgOmJhbmRwYXNzIDpmb3VycG9sZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk9ieGRGaWx0ZXIoX2luLCBfY3V0b2ZmLCBfcmVzb25hbmNlLCBfbXVsdGltb2RlLCBfYmFuZHBhc3MsIF9mb3VycG9sZSk7PgoJfQ==",
    function (_in, _cutoff, _resonance, _multimode, _bandpass, _fourpole) {
      return sc.ObxdFilter(
        _in,
        _cutoff,
        _resonance,
        _multimode,
        _bandpass,
        _fourpole,
      );
    },
  ], [
    ["perlin3"],
    ["x", "y", "z"],
    "eyA6eCA6eSA6eiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBlcmxpbjMoX3gsIF95LCBfeik7PgoJfQ==",
    function (_x, _y, _z) {
      return sc.Perlin3(_x, _y, _z);
    },
  ], [
    ["randN"],
    ["numChan", "lo", "hi"],
    "eyA6bnVtQ2hhbiA6bG8gOmhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUmFuZE4oX251bUNoYW4sIF9sbywgX2hpKTs+Cgl9",
    function (_numChan, _lo, _hi) {
      return sc.RandN(_numChan, _lo, _hi);
    },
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
  ], [
    ["scm"],
    ["clock", "bpm", "rotate", "slip", "shuffle", "skip", "pw"],
    "eyA6Y2xvY2sgOmJwbSA6cm90YXRlIDpzbGlwIDpzaHVmZmxlIDpza2lwIDpwdyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNjbShfY2xvY2ssIF9icG0sIF9yb3RhdGUsIF9zbGlwLCBfc2h1ZmZsZSwgX3NraXAsIF9wdyk7PgoJfQ==",
    function (_clock, _bpm, _rotate, _slip, _shuffle, _skip, _pw) {
      return sc.Scm(_clock, _bpm, _rotate, _slip, _shuffle, _skip, _pw);
    },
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
  ], [
    ["sinGrain"],
    ["trigger", "dur", "freq"],
    "eyA6dHJpZ2dlciA6ZHVyIDpmcmVxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2luR3JhaW4oX3RyaWdnZXIsIF9kdXIsIF9mcmVxKTs+Cgl9",
    function (_trigger, _dur, _freq) {
      return sc.SinGrain(_trigger, _dur, _freq);
    },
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
  ], [
    ["svfBp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZCcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    function (_in, _freq, _q) {
      return sc.SvfBp(_in, _freq, _q);
    },
  ], [
    ["svfHp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZIcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    function (_in, _freq, _q) {
      return sc.SvfHp(_in, _freq, _q);
    },
  ], [
    ["svfLp"],
    ["in", "freq", "q"],
    "eyA6aW4gOmZyZXEgOnEgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdmZMcChfaW4sIF9mcmVxLCBfcSk7PgoJfQ==",
    function (_in, _freq, _q) {
      return sc.SvfLp(_in, _freq, _q);
    },
  ], [
    ["tLinRand"],
    ["lo", "hi", "minmax", "trigger"],
    "eyA6bG8gOmhpIDptaW5tYXggOnRyaWdnZXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5UTGluUmFuZChfbG8sIF9oaSwgX21pbm1heCwgX3RyaWdnZXIpOz4KCX0=",
    function (_lo, _hi, _minmax, _trigger) {
      return sc.TLinRand(_lo, _hi, _minmax, _trigger);
    },
  ], [
    ["tScramble"],
    ["trigger", "inputs"],
    "eyA6dHJpZ2dlciA6aW5wdXRzIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVFNjcmFtYmxlKF90cmlnZ2VyLCBfaW5wdXRzKTs+Cgl9",
    function (_trigger, _inputs) {
      return sc.TScramble(_trigger, _inputs);
    },
  ], [
    ["trigAllocator"],
    ["numChannels", "algorithm", "in", "dur"],
    "eyA6bnVtQ2hhbm5lbHMgOmFsZ29yaXRobSA6aW4gOmR1ciB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaWdBbGxvY2F0b3IoX251bUNoYW5uZWxzLCBfYWxnb3JpdGhtLCBfaW4sIF9kdXIpOz4KCX0=",
    function (_numChannels, _algorithm, _in, _dur) {
      return sc.TrigAllocator(_numChannels, _algorithm, _in, _dur);
    },
  ], [
    ["trigRoundRobin"],
    ["numChannels", "in"],
    "eyA6bnVtQ2hhbm5lbHMgOmluIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVHJpZ1JvdW5kUm9iaW4oX251bUNoYW5uZWxzLCBfaW4pOz4KCX0=",
    function (_numChannels, _in) {
      return sc.TrigRoundRobin(_numChannels, _in);
    },
  ], [
    ["vbJonVerb"],
    ["in", "decay", "damping", "inputbw", "erfl", "tail"],
    "eyA6aW4gOmRlY2F5IDpkYW1waW5nIDppbnB1dGJ3IDplcmZsIDp0YWlsIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVmJKb25WZXJiKF9pbiwgX2RlY2F5LCBfZGFtcGluZywgX2lucHV0YncsIF9lcmZsLCBfdGFpbCk7PgoJfQ==",
    function (_in, _decay, _damping, _inputbw, _erfl, _tail) {
      return sc.VbJonVerb(_in, _decay, _damping, _inputbw, _erfl, _tail);
    },
  ], [
    ["vosim"],
    ["trig", "freq", "nCycles", "decay"],
    "eyA6dHJpZyA6ZnJlcSA6bkN5Y2xlcyA6ZGVjYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Wb3NpbShfdHJpZywgX2ZyZXEsIF9uQ3ljbGVzLCBfZGVjYXkpOz4KCX0=",
    function (_trig, _freq, _nCycles, _decay) {
      return sc.Vosim(_trig, _freq, _nCycles, _decay);
    },
  ], [
    ["wDistances"],
    ["gate", "x", "y", "z", "coordinateList"],
    "eyA6Z2F0ZSA6eCA6eSA6eiA6Y29vcmRpbmF0ZUxpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XRGlzdGFuY2VzKF9nYXRlLCBfeCwgX3ksIF96LCBfY29vcmRpbmF0ZUxpc3QpOz4KCX0=",
    function (_gate, _x, _y, _z, _coordinateList) {
      return sc.WDistances(_gate, _x, _y, _z, _coordinateList);
    },
  ], [
    ["waveLoss"],
    ["in", "drop", "outof", "mode"],
    "eyA6aW4gOmRyb3AgOm91dG9mIDptb2RlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuV2F2ZUxvc3MoX2luLCBfZHJvcCwgX291dG9mLCBfbW9kZSk7PgoJfQ==",
    function (_in, _drop, _outof, _mode) {
      return sc.WaveLoss(_in, _drop, _outof, _mode);
    },
  ], [
    ["wkNearest"],
    ["numChannels", "gate", "x", "y", "z", "coordinateList"],
    "eyA6bnVtQ2hhbm5lbHMgOmdhdGUgOnggOnkgOnogOmNvb3JkaW5hdGVMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuV2tOZWFyZXN0KF9udW1DaGFubmVscywgX2dhdGUsIF94LCBfeSwgX3osIF9jb29yZGluYXRlTGlzdCk7PgoJfQ==",
    function (_numChannels, _gate, _x, _y, _z, _coordinateList) {
      return sc.WkNearest(_numChannels, _gate, _x, _y, _z, _coordinateList);
    },
  ]],
);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "UgenBindings",
  [[
    ["expRandRange"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FeHBSYW5kUmFuZ2UoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
    function (_self, _anObject) {
      return sc.ExpRandRange(_self, _anObject);
    },
  ], [
    ["firstArg"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GaXJzdEFyZyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
    function (_self, _anObject) {
      return sc.FirstArg(_self, _anObject);
    },
  ], [
    ["randRange"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SYW5kUmFuZ2UoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
    function (_self, _anObject) {
      return sc.RandRange(_self, _anObject);
    },
  ], [
    ["ring1"],
    ["self", "anObject"],
    "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SaW5nMShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
    function (_self, _anObject) {
      return sc.Ring1(_self, _anObject);
    },
  ]],
);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["abs", "absoluteValue"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFicyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Abs(_self);
  },
], [
  ["ampDb"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFtcERiKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.AmpDb(_self);
  },
], [
  ["arcCos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY0Nvcyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.ArcCos(_self);
  },
], [
  ["arcSin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY1Npbihfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.ArcSin(_self);
  },
], [
  ["arcTan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFyY1Rhbihfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.ArcTan(_self);
  },
], [
  ["biLinRand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJpTGluUmFuZChfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.BiLinRand(_self);
  },
], [
  ["ceiling"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNlaWwoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Ceil(_self);
  },
], [
  ["coin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvaW4oX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Coin(_self);
  },
], [
  ["cos"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvcyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Cos(_self);
  },
], [
  ["cosh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvc2goX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Cosh(_self);
  },
], [
  ["cpsMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNwc01pZGkoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.CpsMidi(_self);
  },
], [
  ["cube"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkN1YmVkKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.Cubed(_self);
  },
], [
  ["dbAmp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRiQW1wKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.DbAmp(_self);
  },
], [
  ["distort"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRpc3RvcnQoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Distort(_self);
  },
], [
  ["exp"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkV4cChfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Exp(_self);
  },
], [
  ["floor"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZsb29yKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.Floor(_self);
  },
], [
  ["fractionalPart"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZyYWMoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Frac(_self);
  },
], [
  ["hanWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkhhbldpbmRvdyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.HanWindow(_self);
  },
], [
  ["linRand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxpblJhbmRfKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.LinRand_(_self);
  },
], [
  ["log"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Log(_self);
  },
], [
  ["log10"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZzEwKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.Log10(_self);
  },
], [
  ["log2"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkxvZzIoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Log2(_self);
  },
], [
  ["midiCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZGlDcHMoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.MidiCps(_self);
  },
], [
  ["midiRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk1pZGlSYXRpbyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.MidiRatio(_self);
  },
], [
  ["negate", "hyphenMinus"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk5lZyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Neg(_self);
  },
], [
  ["ratioMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJhdGlvTWlkaShfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.RatioMidi(_self);
  },
], [
  ["reciprocal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJlY2lwKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.Recip(_self);
  },
], [
  ["sign"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpZ24oX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Sign(_self);
  },
], [
  ["signedSqrt", "signedSquareRoot"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNxcnQoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Sqrt(_self);
  },
], [
  ["sin"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpbihfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Sin(_self);
  },
], [
  ["sinh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpbmgoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Sinh(_self);
  },
], [
  ["softClip"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNvZnRDbGlwKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.SoftClip(_self);
  },
], [
  ["square"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNxdWFyZWQoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Squared(_self);
  },
], [
  ["sum3Rand"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlN1bTNSYW5kKF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.Sum3Rand(_self);
  },
], [
  ["tan"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRhbihfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.Tan(_self);
  },
], [
  ["tanh"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRhbmgoX3NlbGYpOz4KCX0=",
  function (_self) {
    return sc.Tanh(_self);
  },
], [
  ["triWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlRyaVdpbmRvdyhfc2VsZik7PgoJfQ==",
  function (_self) {
    return sc.TriWindow(_self);
  },
], [
  ["welchWindow"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldlbGNoV2luZG93KF9zZWxmKTs+Cgl9",
  function (_self) {
    return sc.WelchWindow(_self);
  },
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["absDif"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BYnNEaWYoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.AbsDif(_self, _anObject);
  },
], [
  ["amClip"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BbUNsaXAoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.AmClip(_self, _anObject);
  },
], [
  ["atan2"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BdGFuMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Atan2(_self, _anObject);
  },
], [
  ["bitAnd"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CaXRBbmQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.BitAnd(_self, _anObject);
  },
], [
  ["bitOr"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5CaXRPcihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.BitOr(_self, _anObject);
  },
], [
  ["bitShiftLeft", "lessThanSignLessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaGlmdExlZnQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.ShiftLeft(_self, _anObject);
  },
], [
  ["bitShiftRight", "greaterThanSignGreaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TaGlmdFJpZ2h0KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  function (_self, _anObject) {
    return sc.ShiftRight(_self, _anObject);
  },
], [
  ["difSqr"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EaWZTcXIoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.DifSqr(_self, _anObject);
  },
], [
  ["divide", "solidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5GZGl2KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  function (_self, _anObject) {
    return sc.Fdiv(_self, _anObject);
  },
], [
  ["excess"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FeGNlc3MoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Excess(_self, _anObject);
  },
], [
  ["hypotenuse"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5IeXBvdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Hypot(_self, _anObject);
  },
], [
  ["isEqual", "equalsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FcShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Eq(_self, _anObject);
  },
], [
  ["isGreater", "greaterThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Gt(_self, _anObject);
  },
], [
  ["isGreaterOrEqual", "greaterThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Ge(_self, _anObject);
  },
], [
  ["isLess", "lessThanSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MdChfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Lt(_self, _anObject);
  },
], [
  ["isLessOrEqual", "lessThanSignEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Le(_self, _anObject);
  },
], [
  ["isUnequal", "exclamationMarkEqualsSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5OZShfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Ne(_self, _anObject);
  },
], [
  ["max"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NYXgoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Max(_self, _anObject);
  },
], [
  ["min"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NaW4oX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Min(_self, _anObject);
  },
], [
  ["modulo", "mod", "percentSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Nb2QoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Mod(_self, _anObject);
  },
], [
  ["plus", "plusSign"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5BZGQoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Add(_self, _anObject);
  },
], [
  ["power", "circumflexAccent"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Qb3coX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Pow(_self, _anObject);
  },
], [
  ["quotient", "solidusSolidus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5JZGl2KF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  function (_self, _anObject) {
    return sc.Idiv(_self, _anObject);
  },
], [
  ["round"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Sb3VuZFRvKF9zZWxmLCBfYW5PYmplY3QpOz4KCX0=",
  function (_self, _anObject) {
    return sc.RoundTo(_self, _anObject);
  },
], [
  ["scaleNegative"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TY2FsZU5lZyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.ScaleNeg(_self, _anObject);
  },
], [
  ["signedGcd"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5HY2QoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Gcd(_self, _anObject);
  },
], [
  ["signedLcm"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5MY20oX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Lcm(_self, _anObject);
  },
], [
  ["signedPower", "circumflexAccentAsterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Qb3coX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Pow(_self, _anObject);
  },
], [
  ["sqrDif"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TcXJEaWYoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.SqrDif(_self, _anObject);
  },
], [
  ["subtract", "hyphenMinus"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TdWIoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Sub(_self, _anObject);
  },
], [
  ["tableRand"],
  ["bufnum", "trig"],
  "eyA6YnVmbnVtIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVGFibGVSYW5kKF90cmlnLCBfYnVmbnVtKTs+Cgl9",
  function (_bufnum, _trig) {
    return sc.TableRand(_trig, _bufnum);
  },
], [
  ["times", "asterisk"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5NdWwoX3NlbGYsIF9hbk9iamVjdCk7PgoJfQ==",
  function (_self, _anObject) {
    return sc.Mul(_self, _anObject);
  },
], [
  ["truncate"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5UcnVuYyhfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Trunc(_self, _anObject);
  },
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["bilateralClip"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5DbGlwMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Clip2(_self, _anObject);
  },
], [
  ["bilateralFold"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Gb2xkMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Fold2(_self, _anObject);
  },
], [
  ["bilateralWrap"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5XcmFwMihfc2VsZiwgX2FuT2JqZWN0KTs+Cgl9",
  function (_self, _anObject) {
    return sc.Wrap2(_self, _anObject);
  },
], [
  ["clip"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNsaXAoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  function (_in, _lo, _hi) {
    return sc.Clip(_in, _lo, _hi);
  },
], [
  ["degreeToKey"],
  ["bufnum", "in", "octave"],
  "eyA6YnVmbnVtIDppbiA6b2N0YXZlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuRGVncmVlVG9LZXkoX2J1Zm51bSwgX2luLCBfb2N0YXZlKTs+Cgl9",
  function (_bufnum, _in, _octave) {
    return sc.DegreeToKey(_bufnum, _in, _octave);
  },
], [
  ["fold"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkZvbGQoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  function (_in, _lo, _hi) {
    return sc.Fold(_in, _lo, _hi);
  },
], [
  ["linExp"],
  ["in", "srclo", "srchi", "dstlo", "dsthi"],
  "eyA6aW4gOnNyY2xvIDpzcmNoaSA6ZHN0bG8gOmRzdGhpIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluRXhwKF9pbiwgX3NyY2xvLCBfc3JjaGksIF9kc3RsbywgX2RzdGhpKTs+Cgl9",
  function (_in, _srclo, _srchi, _dstlo, _dsthi) {
    return sc.LinExp(_in, _srclo, _srchi, _dstlo, _dsthi);
  },
], [
  ["medianFilter"],
  ["in", "r"],
  "eyA6aW4gOnIgfAoJCXIuaXNOdW1iZXIuaWYgewoJCQl1bmNoZWNrZWRNZWRpYW5GaWx0ZXIoaW4sIEZsb2F0KHIpKQoJCX0gewoJCQlpbi5lcnJvcignbWVkaWFuRmlsdGVyOiBsZW5ndGggbm90IHNjYWxhcicsIFtyXSkKCQl9Cgl9",
  function (_in, _r) {
    return _if_3(_isNumber_1(_r), function () {
      return _uncheckedMedianFilter_2(_in, _Float_1(_r));
    }, function () {
      return _error_3(_in, "medianFilter: length not scalar", [_r]);
    });
  },
], [
  ["modularDistance", "modDif"],
  ["x", "y", "mod"],
  "eyA6eCA6eSA6bW9kIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTW9kRGlmKF94LCBfeSwgX21vZCk7PgoJfQ==",
  function (_x, _y, _mod) {
    return sc.ModDif(_x, _y, _mod);
  },
], [
  ["plus", "plusSign"],
  ["in0", "in1", "in2", "in3"],
  "eyA6aW4wIDppbjEgOmluMiA6aW4zIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3VtNChfaW4wLCBfaW4xLCBfaW4yLCBfaW4zKTs+Cgl9",
  function (_in0, _in1, _in2, _in3) {
    return sc.Sum4(_in0, _in1, _in2, _in3);
  },
], [
  ["timesPlus", "asteriskPlusSign"],
  ["in", "mul", "add"],
  "eyA6aW4gOm11bCA6YWRkIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTXVsQWRkKF9pbiwgX211bCwgX2FkZCk7PgoJfQ==",
  function (_in, _mul, _add) {
    return sc.MulAdd(_in, _mul, _add);
  },
], [
  ["uncheckedMedianFilter"],
  ["in", "r"],
  "eyA6aW4gOnIgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNjLk1lZGlhbihfciAqIDIuMCArIDEuMCwgX2luKTsKCQk+Cgl9",
  function (_in, _r) {
    return sc.Median(_r * 2.0 + 1.0, _in);
  },
], [
  ["wrap"],
  ["in", "lo", "hi"],
  "eyA6aW4gOmxvIDpoaSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldyYXAoX2luLCBfbG8sIF9oaSk7PgoJfQ==",
  function (_in, _lo, _hi) {
    return sc.Wrap(_in, _lo, _hi);
  },
]]);
_declareMethodList_3(["Ugen"], "UgenBindings", [[
  ["clip"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jbGlwKC0xLjAsIDEuMCkKCX0=",
  function (_self) {
    return _clip_3(_self, -1.0, 1.0);
  },
], [
  ["fold"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mb2xkKC0xLjAsIDEuMCkKCX0=",
  function (_self) {
    return _fold_3(_self, -1.0, 1.0);
  },
], [
  ["round"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb3VuZCgxLjApCgl9",
  function (_self) {
    return _round_2(_self, 1.0);
  },
], [
  ["truncate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cnVuY2F0ZSgxLjApCgl9",
  function (_self) {
    return _truncate_2(_self, 1.0);
  },
], [
  ["unitCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKiAxMDAuMCkubWlkaUNwcwoJfQ==",
  function (_self) {
    return _midiCps_1(_asterisk_2(_self, 100.0));
  },
], [
  ["wrap"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53cmFwKC0xLjAsIDEuMCkKCX0=",
  function (_self) {
    return _wrap_3(_self, -1.0, 1.0);
  },
]]);
