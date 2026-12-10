/*  Requires: Clock Ugen  */

_declareType_6("TextureProgram", false, "Texture", ["@Object"], [
  "soundFunction",
  "envelopeFunction",
  "delayTimeFunction",
], "Function");
_declareMethodList_3(["TextureProgram"], "Texture", [[
  ["play"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6Y3VycmVudFRpbWUgfAoJCQlzZWxmLmVudmVsb3BlRnVuY3Rpb24udW5hcnlBcHBseSgKCQkJCXNlbGYuc291bmRGdW5jdGlvbi5udWxsYXJ5QXBwbHkKCQkJKS5wbGF5QXQoY3VycmVudFRpbWUpOwoJCQlzZWxmLmRlbGF5VGltZUZ1bmN0aW9uLm51bGxhcnlBcHBseQoJCX0uc2NoZWR1bGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _schedule_1(sl.annotateFunction(function (_currentTime) {
      /* Statements */
      _playAt_2(
        _unaryApply_2(
          _envelopeFunction_1(_self),
          _nullaryApply_1(_soundFunction_1(_self)),
        ),
        _currentTime,
      );
      return _nullaryApply_1(_delayTimeFunction_1(_self));
    }, ["currentTime"]));
  }, ["self"]),
]]);
_declareMethodList_3(["Function"], "Texture", [[
  ["TextureProgram"],
  ["soundFunction/0", "envelopeFunction/1", "delayTime/0"],
  "eyA6c291bmRGdW5jdGlvbi8wIDplbnZlbG9wZUZ1bmN0aW9uLzEgOmRlbGF5VGltZS8wIHwKCQl1bmNoZWNrZWRUZXh0dXJlUHJvZ3JhbSgKCQkJc291bmRGdW5jdGlvbi8wLAoJCQllbnZlbG9wZUZ1bmN0aW9uLzEsCgkJCWRlbGF5VGltZS8wCgkJKQoJfQ==",
  sl.annotateFunction(
    function (_soundFunction_0, _envelopeFunction_1, _delayTime_0) {
      sl.splArityCheck(
        _soundFunction_0,
        0,
        "Function definition: _soundFunction_0, _envelopeFunction_1, _delayTime_0",
      );
      sl.splArityCheck(
        _envelopeFunction_1,
        1,
        "Function definition: _soundFunction_0, _envelopeFunction_1, _delayTime_0",
      );
      sl.splArityCheck(
        _delayTime_0,
        0,
        "Function definition: _soundFunction_0, _envelopeFunction_1, _delayTime_0",
      ); /* Statements */
      return _uncheckedTextureProgram_3(
        _soundFunction_0,
        _envelopeFunction_1,
        _delayTime_0,
      );
    },
    ["soundFunction/0", "envelopeFunction/1", "delayTime/0"],
  ),
]]);
_declareMethodList_3(["List", "Float", "Ugen"], "Texture", [[
  ["withOverlapEnvelope"],
  ["aUgen", "sustainTime", "transitionTime"],
  "eyA6YVVnZW4gOnN1c3RhaW5UaW1lIDp0cmFuc2l0aW9uVGltZSB8CgkJbGV0IGVudiA9IEVudigKCQkJWzAuMCwgMS4wLCAxLjAsIDAuMF0sCgkJCVt0cmFuc2l0aW9uVGltZSwgc3VzdGFpblRpbWUsIHRyYW5zaXRpb25UaW1lXSwKCQkJJ3NpbicsCgkJCW5pbCwKCQkJbmlsLAoJCQkwLjAKCQkpOwoJCWxldCBhbXAgPSBlbnZHZW4oMS4wLCAxLjAsIDAuMCwgMS4wLCAyLjAsIGVudik7CgkJb3V0KDAuMCwgYVVnZW4gKiBhbXApCgl9",
  sl.annotateFunction(function (_aUgen, _sustainTime, _transitionTime) {
    /* Statements */
    let _env = _Env_6(
      [0.0, 1.0, 1.0, 0.0],
      [_transitionTime, _sustainTime, _transitionTime],
      "sin",
      null,
      null,
      0.0,
    );
    let _amp = _envGen_6(1.0, 1.0, 0.0, 1.0, 2.0, _env);
    return _out_2(0.0, _asterisk_2(_aUgen, _amp));
  }, ["aUgen", "sustainTime", "transitionTime"]),
]]);
_declareMethodList_3(["Function"], "Texture", [[
  ["overlapTextureProgram"],
  ["soundFunction/0", "sustainTime", "transitionTime", "overlap"],
  "eyA6c291bmRGdW5jdGlvbi8wIDpzdXN0YWluVGltZSA6dHJhbnNpdGlvblRpbWUgOm92ZXJsYXAgfAoJCWxldCBkZWxheVRpbWUgPSAoc3VzdGFpblRpbWUgKyAodHJhbnNpdGlvblRpbWUgKiAyLjApKSAvIG92ZXJsYXA7CgkJbGV0IGVudmVsb3BlRnVuY3Rpb24gPSB7IDpzb3VuZCB8CgkJCXNvdW5kLndpdGhPdmVybGFwRW52ZWxvcGUoCgkJCQlzdXN0YWluVGltZSwKCQkJCXRyYW5zaXRpb25UaW1lCgkJCSkKCQl9OwoJCVRleHR1cmVQcm9ncmFtKHNvdW5kRnVuY3Rpb24vMCwgZW52ZWxvcGVGdW5jdGlvbi8xLCB7IGRlbGF5VGltZSB9KQoJfQ==",
  sl.annotateFunction(
    function (_soundFunction_0, _sustainTime, _transitionTime, _overlap) {
      sl.splArityCheck(
        _soundFunction_0,
        0,
        "Function definition: _soundFunction_0, _sustainTime, _transitionTime, _overlap",
      ); /* Statements */
      let _delayTime = _solidus_2(
        _plusSign_2(_sustainTime, _asterisk_2(_transitionTime, 2.0)),
        _overlap,
      );
      let _envelopeFunction_1 = sl.annotateFunction(function (_sound) {
        /* Statements */
        return _withOverlapEnvelope_3(_sound, _sustainTime, _transitionTime);
      }, ["sound"]);
      sl.splArityCheck(
        _envelopeFunction_1,
        1,
        "Initializer: _envelopeFunction_1",
      );
      return _TextureProgram_3(
        _soundFunction_0,
        _envelopeFunction_1,
        sl.annotateFunction(function () {
          /* Statements */
          return _delayTime;
        }, []),
      );
    },
    ["soundFunction/0", "sustainTime", "transitionTime", "overlap"],
  ),
], [
  ["playEvery"],
  ["self/1", "delayTime/0", "aClock"],
  "eyA6c2VsZi8xIDpkZWxheVRpbWUvMCA6YUNsb2NrIHwKCQl7IDpjdXJyZW50VGltZSA6bmV4dERlbGF5IHwKCQkJc2VsZihuZXh0RGVsYXkpLnBsYXlBdChjdXJyZW50VGltZSkKCQl9LnJlcGVhdEV2ZXJ5KGRlbGF5VGltZS8wLCBhQ2xvY2spCgl9",
  sl.annotateFunction(function (_self_1, _delayTime_0, _aClock) {
    sl.splArityCheck(
      _self_1,
      1,
      "Function definition: _self_1, _delayTime_0, _aClock",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_1, _delayTime_0, _aClock",
    ); /* Statements */
    return _repeatEvery_3(
      sl.annotateFunction(function (_currentTime, _nextDelay) {
        /* Statements */
        return _playAt_2(_self_1(_nextDelay), _currentTime);
      }, ["currentTime", "nextDelay"]),
      _delayTime_0,
      _aClock,
    );
  }, ["self/1", "delayTime/0", "aClock"]),
], [
  ["playEvery"],
  ["self/1", "delayTime/0"],
  "eyA6c2VsZi8xIDpkZWxheVRpbWUvMCB8CgkJcGxheUV2ZXJ5KHNlbGYvMSwgZGVsYXlUaW1lLzAsIHN5c3RlbS5jbG9jaykKCX0=",
  sl.annotateFunction(function (_self_1, _delayTime_0) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _delayTime_0");
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self_1, _delayTime_0",
    ); /* Statements */
    return _playEvery_3(_self_1, _delayTime_0, _clock_1(_system));
  }, ["self/1", "delayTime/0"]),
], [
  ["spawnTextureProgram"],
  ["soundFunction/0", "nextTime/0"],
  "eyA6c291bmRGdW5jdGlvbi8wIDpuZXh0VGltZS8wIHwKCQlUZXh0dXJlUHJvZ3JhbShzb3VuZEZ1bmN0aW9uLzAsIGlkZW50aXR5LzEsIG5leHRUaW1lLzApCgl9",
  sl.annotateFunction(function (_soundFunction_0, _nextTime_0) {
    sl.splArityCheck(
      _soundFunction_0,
      0,
      "Function definition: _soundFunction_0, _nextTime_0",
    );
    sl.splArityCheck(
      _nextTime_0,
      0,
      "Function definition: _soundFunction_0, _nextTime_0",
    ); /* Statements */
    return _TextureProgram_3(_soundFunction_0, _identity_1, _nextTime_0);
  }, ["soundFunction/0", "nextTime/0"]),
], [
  ["xFadeTextureProgram"],
  ["soundFunction/0", "sustainTime", "transitionTime"],
  "eyA6c291bmRGdW5jdGlvbi8wIDpzdXN0YWluVGltZSA6dHJhbnNpdGlvblRpbWUgfAoJCW92ZXJsYXBUZXh0dXJlUHJvZ3JhbShzb3VuZEZ1bmN0aW9uLzAsIHN1c3RhaW5UaW1lLCB0cmFuc2l0aW9uVGltZSwgMikKCX0=",
  sl.annotateFunction(
    function (_soundFunction_0, _sustainTime, _transitionTime) {
      sl.splArityCheck(
        _soundFunction_0,
        0,
        "Function definition: _soundFunction_0, _sustainTime, _transitionTime",
      ); /* Statements */
      return _overlapTextureProgram_4(
        _soundFunction_0,
        _sustainTime,
        _transitionTime,
        2n,
      );
    },
    ["soundFunction/0", "sustainTime", "transitionTime"],
  ),
]]);
_declareMethodList_3(["@At"], "Texture", [[
  ["collectTextureProgram"],
  ["self", "soundFunction/1", "delayTime/0"],
  "eyA6c2VsZiA6c291bmRGdW5jdGlvbi8xIDpkZWxheVRpbWUvMCB8CgkJbGV0IGluZGV4ID0gMUw7CgkJbGV0IGVuZEluZGV4ID0gc2VsZi5zaXplOwoJCXNlbGYuaXNFbXB0eS5pZiB7CgkJCXNlbGYuZXJyb3IoJ2NvbGxlY3RUZXh0dXJlUHJvZ3JhbTogZW1wdHkgY29sbGVjdGlvbicpCgkJfSB7CgkJCVRleHR1cmVQcm9ncmFtKAoJCQkJewoJCQkJCWxldCBhbnN3ZXIgPSBzb3VuZEZ1bmN0aW9uKHNlbGZbaW5kZXhdKTsKCQkJCQlpbmRleCA6PSBpbmRleCArIDFMOwoJCQkJCWFuc3dlcgoJCQkJfSwKCQkJCWlkZW50aXR5LzEsCgkJCQl7CgkJCQkJKGluZGV4ID4gZW5kSW5kZXgpLmlmIHsKCQkJCQkJbmlsCgkJCQkJfSB7CgkJCQkJCWRlbGF5VGltZSgpCgkJCQkJfQoJCQkJfQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _soundFunction_1, _delayTime_0) {
    sl.splArityCheck(
      _soundFunction_1,
      1,
      "Function definition: _self, _soundFunction_1, _delayTime_0",
    );
    sl.splArityCheck(
      _delayTime_0,
      0,
      "Function definition: _self, _soundFunction_1, _delayTime_0",
    ); /* Statements */
    let _index = 1n;
    let _endIndex = _size_1(_self);
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "collectTextureProgram: empty collection");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _TextureProgram_3(
          sl.annotateFunction(function () {
            /* Statements */
            let _answer = _soundFunction_1(_at_2(_self, _index));
            _index = _plusSign_2(_index, 1n);
            return _answer;
          }, []),
          _identity_1,
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(_index, _endIndex),
              sl.annotateFunction(function () {
                /* Statements */
                return null;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _delayTime_0();
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "soundFunction/1", "delayTime/0"]),
]]);
