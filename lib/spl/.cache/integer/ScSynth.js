/*  Requires: Ugen  */

_declareType_6("ScSynth", true, "ScSynth", ["@Object"], [], null);
_declareMethodList_3(["ScSynth"], "ScSynth", [[
  ["addOscListener"],
  ["self", "address", "onMessage"],
  "eyA6c2VsZiA6YWRkcmVzcyA6b25NZXNzYWdlIHwKCQk8cHJpbWl0aXZlOgoJCV9zZWxmLmFkZE9zY0xpc3RlbmVyKF9hZGRyZXNzLCBfb25NZXNzYWdlKTsKCQk+CgkJb25NZXNzYWdlCgl9",
  sl.annotateFunction(function (_self, _address, _onMessage) {
    /* Primitive */
    _self.addOscListener(_address, _onMessage);
    /* Statements */
    return _onMessage;
  }, ["self", "address", "onMessage"]),
], [
  ["connect"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuY29ubmVjdCgpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.connect();
  }, ["self"]),
], [
  ["isConnected"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuaXNDb25uZWN0ZWQoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.isConnected();
  }, ["self"]),
], [
  ["mainOrientation"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByZWZlcmVuY2UoJ1NjU3ludGgvT3V0cHV0cy9NYWluL0Zyb250SXNWZXJ0ZXgnLCBmYWxzZSkuaWYgewoJCQkwCgkJfSB7CgkJCTAuNQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _preference_3(_system, "ScSynth/Outputs/Main/FrontIsVertex", false),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.5;
      }, []),
    );
  }, ["self"]),
], [
  ["mainOutputs"],
  ["self"],
  "eyA6c2VsZiB8CgkJc3lzdGVtLnByZWZlcmVuY2UoJ1NjU3ludGgvT3V0cHV0cy9NYWluL051bWJlck9mQ2hhbm5lbHMnLCAyKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _preference_3(_system, "ScSynth/Outputs/Main/NumberOfChannels", 2n);
  }, ["self"]),
], [
  ["options"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3B0aW9uczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.options;
  }, ["self"]),
], [
  ["oscListeners"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYub3NjTGlzdGVuZXJzOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.oscListeners;
  }, ["self"]),
], [
  ["pseudoSlotNameList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWydvcHRpb25zJywgJ29zY0xpc3RlbmVycycsICdyZWFkeVN0YXRlJywgJ3N0YXR1cycsICd1c2VJb1VnZW5zJ10KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return ["options", "oscListeners", "readyState", "status", "useIoUgens"];
  }, ["self"]),
], [
  ["readyState"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVhZHlTdGF0ZTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.readyState;
  }, ["self"]),
], [
  ["removeOscListener"],
  ["self", "address", "onMessage/1"],
  "eyA6c2VsZiA6YWRkcmVzcyA6b25NZXNzYWdlLzEgfAoJCTxwcmltaXRpdmU6CgkJX3NlbGYucmVtb3ZlT3NjTGlzdGVuZXIoX2FkZHJlc3MsIF9vbk1lc3NhZ2VfMSk7CgkJPgoJCW9uTWVzc2FnZS8xCgl9",
  sl.annotateFunction(function (_self, _address, _onMessage_1) {
    sl.splArityCheck(
      _onMessage_1,
      1,
      "Function definition: _self, _address, _onMessage_1",
    ); /* Primitive */
    _self.removeOscListener(_address, _onMessage_1);
    /* Statements */
    return _onMessage_1;
  }, ["self", "address", "onMessage/1"]),
], [
  ["reset"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYucmVzZXQoKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.reset();
  }, ["self"]),
], [
  ["sendOsc"],
  ["self", "oscPacket"],
  "eyA6c2VsZiA6b3NjUGFja2V0IHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBfc2VsZi5zZW5kT3NjKF9lbmNvZGVSZWNvcmRfMShfb3NjUGFja2V0KSk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _oscPacket) {
    /* Primitive */
    return _self.sendOsc(_encodeRecord_1(_oscPacket));
  }, ["self", "oscPacket"]),
], [
  ["setControl"],
  ["self", "index", "value"],
  "eyA6c2VsZiA6aW5kZXggOnZhbHVlIHwKCQlzZWxmLnNlbmRPc2MoT3NjTWVzc2FnZSgnL2Nfc2V0JywgW2luZGV4LCB2YWx1ZV0pKQoJfQ==",
  sl.annotateFunction(function (_self, _index, _value) {
    /* Statements */
    return _sendOsc_2(_self, _OscMessage_2("/c_set", [_index, _value]));
  }, ["self", "index", "value"]),
], [
  ["status"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYuc3RhdHVzOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.status;
  }, ["self"]),
], [
  ["useIoUgens"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX3NlbGYudXNlSW9VZ2VuczsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _self.useIoUgens;
  }, ["self"]),
], [
  ["useWebSocket"],
  ["self", "address"],
  "eyA6c2VsZiA6YWRkcmVzcyB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2Muc2NTeW50aFVzZVdlYlNvY2tldChfc2VsZiwgX2FkZHJlc3MpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _address) {
    /* Primitive */
    return sc.scSynthUseWebSocket(_self, _address);
  }, ["self", "address"]),
]]);
_declareMethodList_3(["System"], "ScSynth", [[
  ["scSynth"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gZ2xvYmFsU2NTeW50aDsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return globalScSynth;
  }, ["self"]),
]]);
_declareMethodList_3(["List", "Ugen"], "ScSynth", [[
  ["lessThanSignExclamationMark"],
  ["self", "aUgen"],
  "eyA6c2VsZiA6YVVnZW4gfAoJCSgKCQkJYVVnZW4uaXNVZ2VuICYgewoJCQkJYVVnZW4uc2NVZ2VuLm51bWJlck9mQ2hhbm5lbHMgPSAwCgkJCX0KCQkpLmlmIHsKCQkJc2VsZi5tdWx0aXBsZVJvb3RHcmFwaChhVWdlbikKCQl9IHsKCQkJZmlyc3RBcmcoc2VsZiwgYVVnZW4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aUgen) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _isUgen_1(_aUgen),
        sl.annotateFunction(function () {
          /* Statements */
          return _equalsSign_2(_numberOfChannels_1(_scUgen_1(_aUgen)), 0n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _multipleRootGraph_2(_self, _aUgen);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _firstArg_2(_self, _aUgen);
      }, []),
    );
  }, ["self", "aUgen"]),
], [
  ["drawUgenGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNjU3luRGVmRmlsZU5hbWUgPSAnL3RtcC9zcGxEcmF3LnNjc3luZGVmJzsKCQlzZWxmLndyaXRlU2NTeW5EZWZGaWxlKAoJCQknQW5vbnltb3VzJywKCQkJc2NTeW5EZWZGaWxlTmFtZQoJCSk7CgkJc3lzdGVtLnN5c3RlbUNvbW1hbmQoCgkJCSdoc2MzLWRvdCcsCgkJCVsKCQkJCSdzY3N5bmRlZi1kcmF3JywKCQkJCXNjU3luRGVmRmlsZU5hbWUKCQkJXQoJCSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splDraw.scsyndef";
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-dot", [
      "scsyndef-draw",
      _scSynDefFileName,
    ]);
  }, ["self"]),
], [
  ["isOutputSignal"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MuaXNPdXRwdXRTaWduYWwoX3NlbGYpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.isOutputSignal(_self);
  }, ["self"]),
], [
  ["kr"],
  ["aUgen"],
  "eyA6YVVnZW4gfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNjLmtyKF9hVWdlbik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_aUgen) {
    /* Primitive */
    return sc.kr(_aUgen);
  }, ["aUgen"]),
], [
  ["multipleRootGraph"],
  ["self", "aUgen"],
  "eyA6c2VsZiA6YVVnZW4gfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNjLm11bHRpcGxlUm9vdEdyYXBoKF9zZWxmLCBfYVVnZW4pOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _aUgen) {
    /* Primitive */
    return sc.multipleRootGraph(_self, _aUgen);
  }, ["self", "aUgen"]),
], [
  ["play"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wbGF5QXQoc3lzdGVtLnNlc3Npb25UaW1lKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _playAt_2(_self, _sessionTime_1(_system));
  }, ["self"]),
], [
  ["playAt"],
  ["self", "sessionTimeInSeconds"],
  "eyA6c2VsZiA6c2Vzc2lvblRpbWVJblNlY29uZHMgfAoJCXNlbGYuaXNPdXRwdXRTaWduYWwuaWYgewoJCQlsZXQgbGF0ZW5jeSA9IDAuMjsgLyogUHJlZmVyZW5jZXMgKi8KCQkJc2VsZi51bmNoZWNrZWRQbGF5QXQoc2Vzc2lvblRpbWVJblNlY29uZHMgKyBsYXRlbmN5KQoJCX0gewoJCQkncGxheUF0OiBub3Qgb3VwdXQgc2lnbmFsPycuZXJyb3IKCQl9Cgl9",
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Statements */
    return _if_3(
      _isOutputSignal_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        let _latency = 0.2;
        return _uncheckedPlayAt_2(
          _self,
          _plusSign_2(_sessionTimeInSeconds, _latency),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("playAt: not ouput signal?");
      }, []),
    );
  }, ["self", "sessionTimeInSeconds"]),
], [
  ["print"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MucHJldHR5UHJpbnRTeW5kZWZPZihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.prettyPrintSyndefOf(_self);
  }, ["self"]),
], [
  ["renderSoundFile"],
  ["self", "fileName", "duration"],
  "eyA6c2VsZiA6ZmlsZU5hbWUgOmR1cmF0aW9uIHwKCQlsZXQgc2NTeW5EZWZGaWxlTmFtZSA9ICcvdG1wL3JlbmRlclNvdW5kRmlsZS5zY3N5bmRlZic7CgkJbGV0IG51bWJlck9mQ2hhbm5lbHMgPSBzZWxmLmlzQ29sbGVjdGlvbi5pZiB7CgkJCXNlbGYuc2l6ZQoJCX0gewoJCQkxCgkJfTsKCQlzZWxmLndyaXRlU2NTeW5EZWZGaWxlKAoJCQknQW5vbnltb3VzJywKCQkJc2NTeW5EZWZGaWxlTmFtZQoJCSk7CgkJc2VsZi5lcnJvcignbm90IGltcGxlbWVudGVkJykKCX0=",
  sl.annotateFunction(function (_self, _fileName, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/renderSoundFile.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _error_2(_self, "not implemented");
  }, ["self", "fileName", "duration"]),
], [
  ["soundPlot"],
  ["self", "duration"],
  "eyA6c2VsZiA6ZHVyYXRpb24gfAoJCWxldCBzY1N5bkRlZkZpbGVOYW1lID0gJy90bXAvc3BsUGxvdC5zY3N5bmRlZic7CgkJbGV0IG51bWJlck9mQ2hhbm5lbHMgPSBzZWxmLmlzQ29sbGVjdGlvbi5pZiB7CgkJCXNlbGYuc2l6ZQoJCX0gewoJCQkxCgkJfTsKCQlzZWxmLndyaXRlU2NTeW5EZWZGaWxlKAoJCQknQW5vbnltb3VzJywKCQkJc2NTeW5EZWZGaWxlTmFtZQoJCSk7CgkJc3lzdGVtLnN5c3RlbUNvbW1hbmQoCgkJCSdoc2MzLXBsb3QnLAoJCQlbCgkJCQknc2NzeW5kZWYnLAoJCQkJc2NTeW5EZWZGaWxlTmFtZSwKCQkJCW51bWJlck9mQ2hhbm5lbHMucHJpbnRTdHJpbmcsCgkJCQlkdXJhdGlvbi5wcmludFN0cmluZwoJCQldCgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _duration) {
    /* Statements */
    let _scSynDefFileName = "/tmp/splPlot.scsyndef";
    let _numberOfChannels = _if_3(
      _isCollection_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _size_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
    _writeScSynDefFile_3(_self, "Anonymous", _scSynDefFileName);
    return _systemCommand_3(_system, "hsc3-plot", [
      "scsyndef",
      _scSynDefFileName,
      _printString_1(_numberOfChannels),
      _printString_1(_duration),
    ]);
  }, ["self", "duration"]),
], [
  ["uncheckedPlayAt"],
  ["self", "sessionTimeInSeconds"],
  "eyA6c2VsZiA6c2Vzc2lvblRpbWVJblNlY29uZHMgfAoJCTxwcmltaXRpdmU6CgkJZ2xvYmFsU2NTeW50aC5wbGF5VWdlbkF0KAoJCQlfc2VsZiwKCQkJX2J1c09mZnNldF8xKF9zZWxmKSwKCQkJLTEsCgkJCTEsCgkJCVtdLAoJCQlfc2Vzc2lvblRpbWVJblNlY29uZHMKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _sessionTimeInSeconds) {
    /* Primitive */
    globalScSynth.playUgenAt(
      _self,
      _busOffset_1(_self),
      -1,
      1,
      [],
      _sessionTimeInSeconds,
    );
  }, ["self", "sessionTimeInSeconds"]),
], [
  ["writeScSynDefFile"],
  ["self", "scSynDefName", "scSynDefFileName"],
  "eyA6c2VsZiA6c2NTeW5EZWZOYW1lIDpzY1N5bkRlZkZpbGVOYW1lIHwKCQlsZXQgZ3JhcGhEZWYgPSBzY1N5bkRlZk5hbWUuZW5jb2RlVWdlbkF0KHNlbGYuYnVzT2Zmc2V0LCBzZWxmKTsKCQlzeXN0ZW0ud3JpdGVCaW5hcnlGaWxlKHNjU3luRGVmRmlsZU5hbWUsIGdyYXBoRGVmKQoJfQ==",
  sl.annotateFunction(function (_self, _scSynDefName, _scSynDefFileName) {
    /* Statements */
    let _graphDef = _encodeUgenAt_3(_scSynDefName, _busOffset_1(_self), _self);
    return _writeBinaryFile_3(_system, _scSynDefFileName, _graphDef);
  }, ["self", "scSynDefName", "scSynDefFileName"]),
]]);
_declareMethodList_3(["Record"], "ScSynth", [[
  ["localControls"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gX1JlY29yZF8xKHNjLmxvY2FsQ29udHJvbHMoX3NlbGYpKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return _Record_1(sc.localControls(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "ScSynth", [[
  ["overlapTexture"],
  ["self", "sustainTime", "transitionTime", "overlap"],
  "eyA6c2VsZiA6c3VzdGFpblRpbWUgOnRyYW5zaXRpb25UaW1lIDpvdmVybGFwIHwKCQlzZWxmLm92ZXJsYXBUZXh0dXJlTGlzdChzdXN0YWluVGltZSwgdHJhbnNpdGlvblRpbWUsIG92ZXJsYXApCgl9",
  sl.annotateFunction(
    function (_self, _sustainTime, _transitionTime, _overlap) {
      /* Statements */
      return _overlapTextureList_4(
        _self,
        _sustainTime,
        _transitionTime,
        _overlap,
      );
    },
    ["self", "sustainTime", "transitionTime", "overlap"],
  ),
], [
  ["overlapTextureList"],
  ["self", "sustainTime", "transitionTime", "overlap"],
  "eyA6c2VsZiA6c3VzdGFpblRpbWUgOnRyYW5zaXRpb25UaW1lIDpvdmVybGFwIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5PdmVybGFwVGV4dHVyZUFycmF5KF9zZWxmLCBfc3VzdGFpblRpbWUsIF90cmFuc2l0aW9uVGltZSwgX292ZXJsYXApOwoJCT4KCX0=",
  sl.annotateFunction(
    function (_self, _sustainTime, _transitionTime, _overlap) {
      /* Primitive */
      return sc.OverlapTextureArray(
        _self,
        _sustainTime,
        _transitionTime,
        _overlap,
      );
    },
    ["self", "sustainTime", "transitionTime", "overlap"],
  ),
], [
  ["xFadeTexture"],
  ["self", "sustainTime", "transitionTime"],
  "eyA6c2VsZiA6c3VzdGFpblRpbWUgOnRyYW5zaXRpb25UaW1lIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5YRmFkZVRleHR1cmUoX3NlbGYsIF9zdXN0YWluVGltZSwgX3RyYW5zaXRpb25UaW1lKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self, _sustainTime, _transitionTime) {
    /* Primitive */
    return sc.XFadeTexture(_self, _sustainTime, _transitionTime);
  }, ["self", "sustainTime", "transitionTime"]),
]]);
_declareMethodList_3(["String"], "ScSynth", [[
  ["sfAcquire"],
  ["self", "numberOfChannels", "channelIndices"],
  "eyA6c2VsZiA6bnVtYmVyT2ZDaGFubmVscyA6Y2hhbm5lbEluZGljZXMgfAoJCTxwcmltaXRpdmU6CgkJcmV0dXJuIHNjLlNmQWNxdWlyZShfc2VsZiwgX251bWJlck9mQ2hhbm5lbHMsIF9jaGFubmVsSW5kaWNlcyk7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self, _numberOfChannels, _channelIndices) {
    /* Primitive */
    return sc.SfAcquire(_self, _numberOfChannels, _channelIndices);
  }, ["self", "numberOfChannels", "channelIndices"]),
], [
  ["sfAcquire1"],
  ["self", "numberOfChannels", "channelIndex"],
  "eyA6c2VsZiA6bnVtYmVyT2ZDaGFubmVscyA6Y2hhbm5lbEluZGV4IHwKCQlzZkFjcXVpcmUoc2VsZiwgbnVtYmVyT2ZDaGFubmVscywgW2NoYW5uZWxJbmRleF0pLmZpcnN0Cgl9",
  sl.annotateFunction(function (_self, _numberOfChannels, _channelIndex) {
    /* Statements */
    return _first_1(_sfAcquire_3(_self, _numberOfChannels, [_channelIndex]));
  }, ["self", "numberOfChannels", "channelIndex"]),
], [
  ["sfAcquireMono"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2ZBY3F1aXJlKHNlbGYsIDEsIFsxXSkuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_sfAcquire_3(_self, 1n, [1n]));
  }, ["self"]),
], [
  ["sfAcquireStereo"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2ZBY3F1aXJlKHNlbGYsIDIsIFsxLCAyXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sfAcquire_3(_self, 2n, [1n, 2n]);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ScSynth", [[
  ["localBuf"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdFZlY3Rvck9yRWxlbWVudHdpc2UgeyA6diB8CgkJCUZsb2F0KHYpLnVuY2hlY2tlZExvY2FsQnVmCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _atVectorOrElementwise_2(
      _self,
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _uncheckedLocalBuf_1(_Float_1(_v));
      }, ["v"]),
    );
  }, ["self"]),
], [
  ["uncheckedLocalBuf"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQlyZXR1cm4gc2MuYXNMb2NhbEJ1Zihfc2VsZik7CgkJPgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.asLocalBuf(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "ScSynth", [[
  ["exclamationMarkGreaterThanSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQltaXgoc2VsZiAhIGFuSW50ZWdlcikKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _mix_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
], [
  ["exclamationMarkCircumflexAccent"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzcGxheShzZWxmICEgYW5JbnRlZ2VyKQoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _splay_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
]]);
