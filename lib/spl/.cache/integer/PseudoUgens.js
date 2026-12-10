/*  Requires: Ugen  */

_declareMethodList_3(["Float", "Integer", "List", "Ugen"], "PseudoUgens", [[
  ["blendXFade"],
  ["y1", "y2", "mu"],
  "eyA6eTEgOnkyIDptdSB8CgkJbGV0IHNpZ25lZE11ID0gbXUubGluTGluKDAuMCwgMS4wLCAtMS4wLCAxLjApOwoJCXhGYWRlMih5MSwgeTIsIHNpZ25lZE11LCAxLjApCgl9",
  sl.annotateFunction(function (_y1, _y2, _mu) {
    /* Statements */
    let _signedMu = _linLin_5(_mu, 0.0, 1.0, -1.0, 1.0);
    return _xFade2_4(_y1, _y2, _signedMu, 1.0);
  }, ["y1", "y2", "mu"]),
], [
  ["brownNoise"],
  ["mul", "add"],
  "eyA6bXVsIDphZGQgfAoJCXsgYnJvd25Ob2lzZSgpIH0gISBtdWwuc2hhcGUgKiBtdWwgKyBhZGQKCX0=",
  sl.annotateFunction(function (_mul, _add) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _brownNoise_0();
          }, []),
          _shape_1(_mul),
        ),
        _mul,
      ),
      _add,
    );
  }, ["mul", "add"]),
], [
  ["clipNoise"],
  ["mul", "add"],
  "eyA6bXVsIDphZGQgfAoJCXsgY2xpcE5vaXNlKCkgfSAhIG11bC5zaGFwZSAqIG11bCArIGFkZAoJfQ==",
  sl.annotateFunction(function (_mul, _add) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _clipNoise_0();
          }, []),
          _shape_1(_mul),
        ),
        _mul,
      ),
      _add,
    );
  }, ["mul", "add"]),
], [
  ["greyNoise"],
  ["mul", "add"],
  "eyA6bXVsIDphZGQgfAoJCXsgZ3JleU5vaXNlKCkgfSAhIG11bC5zaGFwZSAqIG11bCArIGFkZAoJfQ==",
  sl.annotateFunction(function (_mul, _add) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _greyNoise_0();
          }, []),
          _shape_1(_mul),
        ),
        _mul,
      ),
      _add,
    );
  }, ["mul", "add"]),
], [
  ["pinkNoise"],
  ["mul", "add"],
  "eyA6bXVsIDphZGQgfAoJCXsgcGlua05vaXNlKCkgfSAhIG11bC5zaGFwZSAqIG11bCArIGFkZAoJfQ==",
  sl.annotateFunction(function (_mul, _add) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _pinkNoise_0();
          }, []),
          _shape_1(_mul),
        ),
        _mul,
      ),
      _add,
    );
  }, ["mul", "add"]),
], [
  ["whiteNoise"],
  ["mul", "add"],
  "eyA6bXVsIDphZGQgfAoJCXsgd2hpdGVOb2lzZSgpIH0gISBtdWwuc2hhcGUgKiBtdWwgKyBhZGQKCX0=",
  sl.annotateFunction(function (_mul, _add) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(
        _exclamationMark_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _whiteNoise_0();
          }, []),
          _shape_1(_mul),
        ),
        _mul,
      ),
      _add,
    );
  }, ["mul", "add"]),
]]);
_declareMethodList_3(["Ugen"], "PseudoUgens", [[
  ["blend"],
  ["y1", "y2", "mu"],
  "eyA6eTEgOnkyIDptdSB8CgkJYmxlbmRYRmFkZSh5MSwgeTIsIG11KQoJfQ==",
  sl.annotateFunction(function (_y1, _y2, _mu) {
    /* Statements */
    return _blendXFade_3(_y1, _y2, _mu);
  }, ["y1", "y2", "mu"]),
], [
  ["feedforwardFeedbackward"],
  ["in", "forward/2", "backward/1"],
  "eyA6aW4gOmZvcndhcmQvMiA6YmFja3dhcmQvMSB8CgkJbGV0IG1heEJsb2NrU2l6ZSA9IDUxMjsKCQlsZXQgYnVmZmVyID0gYnVmQWxsb2MoMSwgbWF4QmxvY2tTaXplICsgMSkuYnVmQ2xlYXI7CgkJbGV0IGRlbGF5VGltZSA9IGNvbnRyb2xEdXIoKTsKCQlsZXQgcmVhZGVyID0gZGVsYXlUYXAoYnVmZmVyLCBkZWxheVRpbWUpOwoJCWxldCBiYWNrd2FyZEFuc3dlciA9IGJhY2t3YXJkKHJlYWRlcik7CgkJbGV0IGZvcndhcmRBbnN3ZXIgPSBmb3J3YXJkKGluLCBiYWNrd2FyZEFuc3dlcik7CgkJbGV0IHdyaXRlciA9IGRlbGF5V3JpdGUoYnVmZmVyLCBmb3J3YXJkQW5zd2VyKTsKCQlbYmFja3dhcmRBbnN3ZXIsIGZvcndhcmRBbnN3ZXJdLmFueVNhdGlzZnkoaXNMaXN0LzEpLmlmVHJ1ZSB7CgkJCSdGZWVkZm9yd2FyZEZlZWRiYWNrd2FyZDogcHJvY2Vzc29ycyBub3QgbW9ub3Bob25pYycuZXJyb3IKCQl9OwoJCWZvcndhcmRBbnN3ZXIgPCEgd3JpdGVyCgl9",
  sl.annotateFunction(function (_in, _forward_2, _backward_1) {
    sl.splArityCheck(
      _forward_2,
      2,
      "Function definition: _in, _forward_2, _backward_1",
    );
    sl.splArityCheck(
      _backward_1,
      1,
      "Function definition: _in, _forward_2, _backward_1",
    ); /* Statements */
    let _maxBlockSize = 512n;
    let _buffer = _bufClear_1(_bufAlloc_2(1n, _plusSign_2(_maxBlockSize, 1n)));
    let _delayTime = _controlDur_0();
    let _reader = _delayTap_2(_buffer, _delayTime);
    let _backwardAnswer = _backward_1(_reader);
    let _forwardAnswer = _forward_2(_in, _backwardAnswer);
    let _writer = _delayWrite_2(_buffer, _forwardAnswer);
    _ifTrue_2(
      _anySatisfy_2([_backwardAnswer, _forwardAnswer], _isList_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("FeedforwardFeedbackward: processors not monophonic");
      }, []),
    );
    return _lessThanSignExclamationMark_2(_forwardAnswer, _writer);
  }, ["in", "forward/2", "backward/1"]),
]]);
_declareMethodList_3(["List"], "PseudoUgens", [[
  ["feedforwardFeedbackward"],
  ["in", "forward/2", "backward/1"],
  "eyA6aW4gOmZvcndhcmQvMiA6YmFja3dhcmQvMSB8CgkJaW4uY29sbGVjdCB7IDp4IHwKCQkJZmVlZGZvcndhcmRGZWVkYmFja3dhcmQoeCwgZm9yd2FyZC8yLCBiYWNrd2FyZC8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_in, _forward_2, _backward_1) {
    sl.splArityCheck(
      _forward_2,
      2,
      "Function definition: _in, _forward_2, _backward_1",
    );
    sl.splArityCheck(
      _backward_1,
      1,
      "Function definition: _in, _forward_2, _backward_1",
    ); /* Statements */
    return _collect_2(
      _in,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _feedforwardFeedbackward_3(_x, _forward_2, _backward_1);
      }, ["x"]),
    );
  }, ["in", "forward/2", "backward/1"]),
]]);
_declareMethodList_3(["Float", "Integer", "List", "Ugen"], "PseudoUgens", [[
  ["audioOut"],
  ["channelsList"],
  "eyA6Y2hhbm5lbHNMaXN0IHwKCQlvdXQoMC4wLCBjaGFubmVsc0xpc3QpCgl9",
  sl.annotateFunction(function (_channelsList) {
    /* Statements */
    return _out_2(0.0, _channelsList);
  }, ["channelsList"]),
], [
  ["cc"],
  ["index"],
  "eyA6aW5kZXggfAoJCWNvbnRyb2xJbigxLjAsIDExMDAwLjAgKyBpbmRleCAtIDEuMCkKCX0=",
  sl.annotateFunction(function (_index) {
    /* Statements */
    return _controlIn_2(1.0, _hyphenMinus_2(_plusSign_2(11000.0, _index), 1.0));
  }, ["index"]),
], [
  ["curveGen"],
  ["gate", "levels", "times", "curves"],
  "eyA6Z2F0ZSA6bGV2ZWxzIDp0aW1lcyA6Y3VydmVzIHwKCQlFbnYobGV2ZWxzLCB0aW1lcywgY3VydmVzLCBuaWwsIG5pbCwgMC4wKS5hc0VudkdlbihnYXRlKQoJfQ==",
  sl.annotateFunction(function (_gate, _levels, _times, _curves) {
    /* Statements */
    return _asEnvGen_2(
      _Env_6(_levels, _times, _curves, null, null, 0.0),
      _gate,
    );
  }, ["gate", "levels", "times", "curves"]),
], [
  ["demandImpulseSequencer"],
  ["self", "trig"],
  "eyA6c2VsZiA6dHJpZyB8CgkJZGVtYW5kU2VxdWVuY2VyKHNlbGYsIHRyaWcpICogdHJpZyh0cmlnLCBzYW1wbGVEdXIoKSkKCX0=",
  sl.annotateFunction(function (_self, _trig) {
    /* Statements */
    return _asterisk_2(
      _demandSequencer_2(_self, _trig),
      _trig_2(_trig, _sampleDur_0()),
    );
  }, ["self", "trig"]),
], [
  ["demandSequencer"],
  ["self", "trig"],
  "eyA6c2VsZiA6dHJpZyB8CgkJZGVtYW5kKHRyaWcsIDAuMCwgZHNlcShJbmZpbml0eSwgc2VsZikpCgl9",
  sl.annotateFunction(function (_self, _trig) {
    /* Statements */
    return _demand_3(_trig, 0.0, _dseq_2(Infinity, _self));
  }, ["self", "trig"]),
], [
  ["distances"],
  ["x", "y", "z", "coordinateList"],
  "eyA6eCA6eSA6eiA6Y29vcmRpbmF0ZUxpc3QgfAoJCXdEaXN0YW5jZXMoMS4wLCB4LCB5LCB6LCBjb29yZGluYXRlTGlzdCkKCX0=",
  sl.annotateFunction(function (_x, _y, _z, _coordinateList) {
    /* Statements */
    return _wDistances_5(1.0, _x, _y, _z, _coordinateList);
  }, ["x", "y", "z", "coordinateList"]),
], [
  ["durationSequencer"],
  ["self", "dur"],
  "eyA6c2VsZiA6ZHVyIHwKCQlkdXR5KGR1ciwgMC4wLCBkc2VxKEluZmluaXR5LCBzZWxmKSkKCX0=",
  sl.annotateFunction(function (_self, _dur) {
    /* Statements */
    return _duty_3(_dur, 0.0, _dseq_2(Infinity, _self));
  }, ["self", "dur"]),
], [
  ["envBreakPoint"],
  ["breakPointList", "curves"],
  "eyA6YnJlYWtQb2ludExpc3QgOmN1cnZlcyB8CgkJbGV0IG4gPSBicmVha1BvaW50TGlzdC5zaXplOwoJCWxldCBtID0gbiAtIDFMOwoJCUVudigKCQkJMUwudG9CeShuLCAyTCkuY29sbGVjdCB7IDppbmRleCB8CgkJCQlicmVha1BvaW50TGlzdFtpbmRleF0KCQkJfSwKCQkJMkwudG9CeShtLCAyTCkuY29sbGVjdCB7IDppbmRleCB8CgkJCQlicmVha1BvaW50TGlzdFtpbmRleF0KCQkJfS5kaWZmZXJlbnRpYXRlLAoJCQljdXJ2ZXMsCgkJCW5pbCwKCQkJbmlsLAoJCQkwLjAKCQkpCgl9",
  sl.annotateFunction(function (_breakPointList, _curves) {
    /* Statements */
    let _n = _size_1(_breakPointList);
    let _m = _hyphenMinus_2(_n, 1n);
    return _Env_6(
      _collect_2(
        _toBy_3(1n, _n, 2n),
        sl.annotateFunction(function (_index) {
          /* Statements */
          return _at_2(_breakPointList, _index);
        }, ["index"]),
      ),
      _differentiate_1(
        _collect_2(
          _toBy_3(2n, _m, 2n),
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _at_2(_breakPointList, _index);
          }, ["index"]),
        ),
      ),
      _curves,
      null,
      null,
      0.0,
    );
  }, ["breakPointList", "curves"]),
], [
  ["envLinen"],
  ["attackTime", "sustainTime", "releaseTime", "level", "curve"],
  "eyA6YXR0YWNrVGltZSA6c3VzdGFpblRpbWUgOnJlbGVhc2VUaW1lIDpsZXZlbCA6Y3VydmUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5FbnZMaW5lbihfYXR0YWNrVGltZSwgX3N1c3RhaW5UaW1lLCBfcmVsZWFzZVRpbWUsIF9sZXZlbCwgX2N1cnZlKTs+Cgl9",
  sl.annotateFunction(
    function (_attackTime, _sustainTime, _releaseTime, _level, _curve) {
      /* Primitive */
      return sc.EnvLinen(
        _attackTime,
        _sustainTime,
        _releaseTime,
        _level,
        _curve,
      );
    },
    ["attackTime", "sustainTime", "releaseTime", "level", "curve"],
  ),
], [
  ["eqBalance2"],
  ["left", "right", "pos"],
  "eyA6bGVmdCA6cmlnaHQgOnBvcyB8CgkJYmFsYW5jZTIobGVmdCwgcmlnaHQsIHBvcywgMS4wKQoJfQ==",
  sl.annotateFunction(function (_left, _right, _pos) {
    /* Statements */
    return _balance2_4(_left, _right, _pos, 1.0);
  }, ["left", "right", "pos"]),
], [
  ["eqPan2"],
  ["in", "pos"],
  "eyA6aW4gOnBvcyB8CgkJcGFuMihpbiwgcG9zLCAxLjApCgl9",
  sl.annotateFunction(function (_in, _pos) {
    /* Statements */
    return _pan2_3(_in, _pos, 1.0);
  }, ["in", "pos"]),
], [
  ["expRange"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQlsaW5FeHAoc2VsZiwgLTEuMCwgMS4wLCBsbywgaGkpCgl9",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _linExp_5(_self, -1.0, 1.0, _lo, _hi);
  }, ["self", "lo", "hi"]),
], [
  ["fm7Matrix"],
  ["ctlMatrix", "modMatrix"],
  "eyA6Y3RsTWF0cml4IDptb2RNYXRyaXggfAoJCWZtNyhjdGxNYXRyaXguY2F0ZW5hdGUsIG1vZE1hdHJpeC5jYXRlbmF0ZSkKCX0=",
  sl.annotateFunction(function (_ctlMatrix, _modMatrix) {
    /* Statements */
    return _fm7_2(_catenate_1(_ctlMatrix), _catenate_1(_modMatrix));
  }, ["ctlMatrix", "modMatrix"]),
], [
  ["holdSequence"],
  ["inList", "dur"],
  "eyA6aW5MaXN0IDpkdXIgfAoJCWxldCBnYXRlID0gZHVyYXRpb25HYXRlKGR1cik7CgkJbGV0IHRyaWcgPSB0cmlnMShnYXRlLCBzYW1wbGVEdXIoKSk7CgkJbGV0IGluZGV4ID0gc3RlcHBlcih0cmlnLmtyLCAxLjAsIDAuMCwgaW5MaXN0LnNpemUgLSAxLjAsIDEuMCwgMC4wKTsKCQlsYXRjaCgKCQkJc2VsZWN0VChpbmRleCwgaW5MaXN0KSwgLyogbXVsdGlwbGV4ZXIgKi8KCQkJdHJpZwoJCSkKCX0=",
  sl.annotateFunction(function (_inList, _dur) {
    /* Statements */
    let _gate = _durationGate_1(_dur);
    let _trig = _trig1_2(_gate, _sampleDur_0());
    let _index = _stepper_6(
      _kr_1(_trig),
      1.0,
      0.0,
      _hyphenMinus_2(_size_1(_inList), 1.0),
      1.0,
      0.0,
    );
    return _latch_2(_selectT_2(_index, _inList), _trig);
  }, ["inList", "dur"]),
], [
  ["iRand0"],
  ["self"],
  "eyA6c2VsZiB8CgkJaVJhbmQoMC4wLCBzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _iRand_2(0.0, _self);
  }, ["self"]),
], [
  ["iRand1"],
  ["self"],
  "eyA6c2VsZiB8CgkJaVJhbmQoMS4wLCBzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _iRand_2(1.0, _self);
  }, ["self"]),
], [
  ["iRand2"],
  ["self"],
  "eyA6c2VsZiB8CgkJaVJhbmQoMC4wIC0gc2VsZiwgc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _iRand_2(_hyphenMinus_2(0.0, _self), _self);
  }, ["self"]),
], [
  ["impulseSequencer"],
  ["self", "trig"],
  "eyA6c2VsZiA6dHJpZyB8CgkJc2VxdWVuY2VyKHNlbGYsIHRyaWcpICogdHJpZyh0cmlnLCBzYW1wbGVEdXIoKSkKCX0=",
  sl.annotateFunction(function (_self, _trig) {
    /* Statements */
    return _asterisk_2(
      _sequencer_2(_self, _trig),
      _trig_2(_trig, _sampleDur_0()),
    );
  }, ["self", "trig"]),
], [
  ["kNearest"],
  ["numChannels", "x", "y", "z", "coordinateList"],
  "eyA6bnVtQ2hhbm5lbHMgOnggOnkgOnogOmNvb3JkaW5hdGVMaXN0IHwKCQl3a05lYXJlc3QobnVtQ2hhbm5lbHMsIDEuMCwgeCwgeSwgeiwgY29vcmRpbmF0ZUxpc3QpCgl9",
  sl.annotateFunction(function (_numChannels, _x, _y, _z, _coordinateList) {
    /* Statements */
    return _wkNearest_6(_numChannels, 1.0, _x, _y, _z, _coordinateList);
  }, ["numChannels", "x", "y", "z", "coordinateList"]),
], [
  ["linCurve"],
  ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCA6Y3VydmUgfAoJCWxldCBncm93ID0gY3VydmUuZXhwOwoJCWxldCBhID0gb3V0TWF4IC0gb3V0TWluIC8gKDEuMCAtIGdyb3cpOwoJCWxldCBiID0gb3V0TWluICsgYTsKCQlsZXQgc2NhbGVkID0gKHNlbGYuY2xpcChpbk1pbiwgaW5NYXgpIC0gaW5NaW4pIC8gKGluTWF4IC0gaW5NaW4pOwoJCWxldCBjdXJ2ZWRSZXN1bHQgPSBiIC0gKGEgKiAoZ3JvdyBeIHNjYWxlZCkpOwoJCWN1cnZlLmlzTnVtYmVyLmlmIHsKCQkJY3VydmVkUmVzdWx0CgkJfSB7CgkJCXNlbGVjdDIoCgkJCQljdXJ2ZS5hYnMgPj0gMC4xMjUsCgkJCQljdXJ2ZWRSZXN1bHQsCgkJCQlzZWxmLmxpbkxpbihpbk1pbiwgaW5NYXgsIG91dE1pbiwgb3V0TWF4KQoJCQkpCgkJfQoJfQ==",
  sl.annotateFunction(
    function (_self, _inMin, _inMax, _outMin, _outMax, _curve) {
      /* Statements */
      let _grow = _exp_1(_curve);
      let _a = _solidus_2(
        _hyphenMinus_2(_outMax, _outMin),
        _hyphenMinus_2(1.0, _grow),
      );
      let _b = _plusSign_2(_outMin, _a);
      let _scaled = _solidus_2(
        _hyphenMinus_2(_clip_3(_self, _inMin, _inMax), _inMin),
        _hyphenMinus_2(_inMax, _inMin),
      );
      let _curvedResult = _hyphenMinus_2(
        _b,
        _asterisk_2(_a, _circumflexAccent_2(_grow, _scaled)),
      );
      return _if_3(
        _isNumber_1(_curve),
        sl.annotateFunction(function () {
          /* Statements */
          return _curvedResult;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _select2_3(
            _greaterThanSignEqualsSign_2(_abs_1(_curve), 0.125),
            _curvedResult,
            _linLin_5(_self, _inMin, _inMax, _outMin, _outMax),
          );
        }, []),
      );
    },
    ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  ),
], [
  ["linGen"],
  ["gate", "levels", "times"],
  "eyA6Z2F0ZSA6bGV2ZWxzIDp0aW1lcyB8CgkJRW52KGxldmVscywgdGltZXMsIFsnbGluJ10sIG5pbCwgbmlsLCAwLjApLmFzRW52R2VuKGdhdGUpCgl9",
  sl.annotateFunction(function (_gate, _levels, _times) {
    /* Statements */
    return _asEnvGen_2(
      _Env_6(_levels, _times, ["lin"], null, null, 0.0),
      _gate,
    );
  }, ["gate", "levels", "times"]),
], [
  ["linLin"],
  ["self", "srcLo", "srcHi", "dstLo", "dstHi"],
  "eyA6c2VsZiA6c3JjTG8gOnNyY0hpIDpkc3RMbyA6ZHN0SGkgfAoJCWxldCBtdWwgPSAoZHN0SGkgLSBkc3RMbykgLyAoc3JjSGkgLSBzcmNMbyk7CgkJbGV0IGFkZCA9IGRzdExvIC0gKG11bCAqIHNyY0xvKTsKCQlzZWxmLmNsaXAoc3JjTG8sIHNyY0hpKS50aW1lc1BsdXMobXVsLCBhZGQpCgl9",
  sl.annotateFunction(function (_self, _srcLo, _srcHi, _dstLo, _dstHi) {
    /* Statements */
    let _mul = _solidus_2(
      _hyphenMinus_2(_dstHi, _dstLo),
      _hyphenMinus_2(_srcHi, _srcLo),
    );
    let _add = _hyphenMinus_2(_dstLo, _asterisk_2(_mul, _srcLo));
    return _timesPlus_3(_clip_3(_self, _srcLo, _srcHi), _mul, _add);
  }, ["self", "srcLo", "srcHi", "dstLo", "dstHi"]),
], [
  ["linRand0"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGluUmFuZCgwLCBzZWxmLCAxLjApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linRand_3(0n, _self, 1.0);
  }, ["self"]),
], [
  ["linRange"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQlsaW5MaW4oc2VsZiwgLTEuMCwgMS4wLCBsbywgaGkpCgl9",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _linLin_5(_self, -1.0, 1.0, _lo, _hi);
  }, ["self", "lo", "hi"]),
], [
  ["mouseX"],
  ["minval", "maxval"],
  "eyA6bWludmFsIDptYXh2YWwgfAoJCW1vdXNlWChtaW52YWwsIG1heHZhbCwgMC4wLCAwLjIpCgl9",
  sl.annotateFunction(function (_minval, _maxval) {
    /* Statements */
    return _mouseX_4(_minval, _maxval, 0.0, 0.2);
  }, ["minval", "maxval"]),
], [
  ["mouseY"],
  ["minval", "maxval"],
  "eyA6bWludmFsIDptYXh2YWwgfAoJCW1vdXNlWShtaW52YWwsIG1heHZhbCwgMC4wLCAwLjIpCgl9",
  sl.annotateFunction(function (_minval, _maxval) {
    /* Statements */
    return _mouseY_4(_minval, _maxval, 0.0, 0.2);
  }, ["minval", "maxval"]),
], [
  ["pulseDpw"],
  ["freq", "width"],
  "eyA6ZnJlcSA6d2lkdGggfAoJCXNhd0RwdyhmcmVxLCAwLjApCgkJLSBzYXdEcHcoCgkJCWZyZXEsCgkJCSh3aWR0aCArIHdpZHRoKS53cmFwKC0xLjAsIDEuMCkKCQkpCgl9",
  sl.annotateFunction(function (_freq, _width) {
    /* Statements */
    return _hyphenMinus_2(
      _sawDpw_2(_freq, 0.0),
      _sawDpw_2(_freq, _wrap_3(_plusSign_2(_width, _width), -1.0, 1.0)),
    );
  }, ["freq", "width"]),
], [
  ["rand0"],
  ["self"],
  "eyA6c2VsZiB8CgkJcmFuZCgwLjAsIHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rand_2(0.0, _self);
  }, ["self"]),
], [
  ["rand2"],
  ["self"],
  "eyA6c2VsZiB8CgkJcmFuZCgwLjAgLSBzZWxmLCBzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rand_2(_hyphenMinus_2(0.0, _self), _self);
  }, ["self"]),
], [
  ["selectXFocus"],
  ["which", "array", "focus", "wrap"],
  "eyA6d2hpY2ggOmFycmF5IDpmb2N1cyA6d3JhcCB8CgkJd3JhcC5pZiB7CgkJCWFycmF5LndpdGhJbmRleENvbGxlY3QgeyA6aW5wdXQgOmluZGV4IHwKCQkJCSgxLjAgLSAobW9kdWxhckRpc3RhbmNlKHdoaWNoLCBpbmRleCAtIDEuMCwgYXJyYXkuc2l6ZSkgKiBmb2N1cykpLm1heCgwLjApICogaW5wdXQKCQkJfS5zdW0KCQl9IHsKCQkJYXJyYXkud2l0aEluZGV4Q29sbGVjdCB7IDppbnB1dCA6aW5kZXggfAoJCQkJKDEgLSAoYWJzRGlmKHdoaWNoLCBpbmRleCAtIDEuMCkgKiBmb2N1cykpLm1heCgwLjApICogaW5wdXQKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_which, _array, _focus, _wrap) {
    /* Statements */
    return _if_3(
      _wrap,
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_1(
          _withIndexCollect_2(
            _array,
            sl.annotateFunction(function (_input, _index) {
              /* Statements */
              return _asterisk_2(
                _max_2(
                  _hyphenMinus_2(
                    1.0,
                    _asterisk_2(
                      _modularDistance_3(
                        _which,
                        _hyphenMinus_2(_index, 1.0),
                        _size_1(_array),
                      ),
                      _focus,
                    ),
                  ),
                  0.0,
                ),
                _input,
              );
            }, ["input", "index"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withIndexCollect_2(
          _array,
          sl.annotateFunction(function (_input, _index) {
            /* Statements */
            return _asterisk_2(
              _max_2(
                _hyphenMinus_2(
                  1n,
                  _asterisk_2(
                    _absDif_2(_which, _hyphenMinus_2(_index, 1.0)),
                    _focus,
                  ),
                ),
                0.0,
              ),
              _input,
            );
          }, ["input", "index"]),
        );
      }, []),
    );
  }, ["which", "array", "focus", "wrap"]),
], [
  ["sequencer"],
  ["inList", "trig"],
  "eyA6aW5MaXN0IDp0cmlnIHwKCQlzZWxlY3RUKAoJCQlzdGVwcGVyKHRyaWcua3IsIDEuMCwgMC4wLCBpbkxpc3Quc2l6ZSAtIDEuMCwgMS4wLCAwLjApLAoJCQlpbkxpc3QKCQkpIC8qIG11bHRpcGxleGVyICovCgl9",
  sl.annotateFunction(function (_inList, _trig) {
    /* Statements */
    return _selectT_2(
      _stepper_6(
        _kr_1(_trig),
        1.0,
        0.0,
        _hyphenMinus_2(_size_1(_inList), 1.0),
        1.0,
        0.0,
      ),
      _inList,
    );
  }, ["inList", "trig"]),
], [
  ["silent"],
  ["numChannels"],
  "eyA6bnVtQ2hhbm5lbHMgfAoJCShudW1DaGFubmVscyA9IDFMKS5pZiB7CgkJCWRjKDAuMCkKCQl9IHsKCQkJTGlzdChudW1DaGFubmVscywgZGMoMC4wKSkKCQl9Cgl9",
  sl.annotateFunction(function (_numChannels) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_numChannels, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _dc_1(0.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(_numChannels, _dc_1(0.0));
      }, []),
    );
  }, ["numChannels"]),
], [
  ["smoothSaw"],
  ["freq", "sharpness"],
  "eyA6ZnJlcSA6c2hhcnBuZXNzIHwKCQlsZXQgcCA9IGxmU2F3KGZyZXEsIDAuMCk7CgkJbGV0IHcgPSAxLjAgLSAocC5hYnMgXiAoMi4wIF4gc2hhcnBuZXNzKSk7CgkJcCAqIHcKCX0=",
  sl.annotateFunction(function (_freq, _sharpness) {
    /* Statements */
    let _p = _lfSaw_2(_freq, 0.0);
    let _w = _hyphenMinus_2(
      1.0,
      _circumflexAccent_2(_abs_1(_p), _circumflexAccent_2(2.0, _sharpness)),
    );
    return _asterisk_2(_p, _w);
  }, ["freq", "sharpness"]),
], [
  ["splayAz"],
  [
    "numChannels",
    "inList",
    "spread",
    "level",
    "width",
    "center",
    "orientation",
    "levelComp",
  ],
  "eyA6bnVtQ2hhbm5lbHMgOmluTGlzdCA6c3ByZWFkIDpsZXZlbCA6d2lkdGggOmNlbnRlciA6b3JpZW50YXRpb24gOmxldmVsQ29tcCB8CgkJbGV0IG4gPSAxTC5tYXgoaW5MaXN0LnNpemUpOwoJCWxldCBwb3MgPSAobiA9IDFMKS5pZiB7CgkJCWNlbnRlcgoJCX0gewoJCQlsZXQgbm9ybWFsaXplZFNwcmVhZCA9IHNwcmVhZCAqICgobiAtIDEuMCkgLyBuKTsKCQkJWwoJCQkJY2VudGVyIC0gbm9ybWFsaXplZFNwcmVhZCwKCQkJCWNlbnRlciArIG5vcm1hbGl6ZWRTcHJlYWQKCQkJXS5yZXNhbXBsZShuKQoJCX07CgkJbGV2ZWxDb21wLmlmVHJ1ZSB7CgkJCS8qIENmLiA8aHR0cHM6Ly9naXRodWIuY29tL3N1cGVyY29sbGlkZXIvc3VwZXJjb2xsaWRlci9pc3N1ZXMvNTcwNj4KCQkJTm90ZSB0aGF0IGRlbGV0aW5nIC5zcXJ0IGNhbiBkcmFtYXRpY2FsbHkgYWx0ZXIgZmVlZGJhY2sgcGF0aHMuICovCgkJCWxldmVsIDo9IGxldmVsICogbi5yZWNpcHJvY2FsLnNxcnQKCQl9OwoJCXBhbkF6KAoJCQludW1DaGFubmVscywgaW5MaXN0LCBwb3MsIGxldmVsLCB3aWR0aCwgb3JpZW50YXRpb24KCQkpLm11bHRpcGxlQ2hhbm5lbEV4cGFuZAoJCS5jb2xsZWN0KHN1bS8xKQoJfQ==",
  sl.annotateFunction(
    function (
      _numChannels,
      _inList,
      _spread,
      _level,
      _width,
      _center,
      _orientation,
      _levelComp,
    ) {
      /* Statements */
      let _n = _max_2(1n, _size_1(_inList));
      let _pos = _if_3(
        _equalsSign_2(_n, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return _center;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _normalizedSpread = _asterisk_2(
            _spread,
            _solidus_2(_hyphenMinus_2(_n, 1.0), _n),
          );
          return _resample_2([
            _hyphenMinus_2(_center, _normalizedSpread),
            _plusSign_2(_center, _normalizedSpread),
          ], _n);
        }, []),
      );
      _ifTrue_2(
        _levelComp,
        sl.annotateFunction(function () {
          /* Statements */
          return _level = _asterisk_2(_level, _sqrt_1(_reciprocal_1(_n)));
        }, []),
      );
      return _collect_2(
        _multipleChannelExpand_1(
          _panAz_6(_numChannels, _inList, _pos, _level, _width, _orientation),
        ),
        _sum_1,
      );
    },
    [
      "numChannels",
      "inList",
      "spread",
      "level",
      "width",
      "center",
      "orientation",
      "levelComp",
    ],
  ),
], [
  ["tBufChoose"],
  ["tr", "buf"],
  "eyA6dHIgOmJ1ZiB8CgkJYnVmUmQoCgkJCTFMLAoJCQlidWYsCgkJCXRpUmFuZCgwLjAsIGJ1ZkZyYW1lcyhidWYpIC0gMS4wLCB0ciksCgkJCTAuMCwKCQkJMS4wIC8qIDEgPSBObyBJbnRlcnBvbGF0aW9uICovCgkJKQoJfQ==",
  sl.annotateFunction(function (_tr, _buf) {
    /* Statements */
    return _bufRd_5(
      1n,
      _buf,
      _tiRand_3(0.0, _hyphenMinus_2(_bufFrames_1(_buf), 1.0), _tr),
      0.0,
      1.0,
    );
  }, ["tr", "buf"]),
], [
  ["tChoose"],
  ["tr", "inList"],
  "eyA6dHIgOmluTGlzdCB8CgkJaW5MaXN0LmRlZXBBbGxTYXRpc2Z5KGlzU2NhbGFyLzEpLmlmIHsKCQkJdEJ1ZkNob29zZSh0ciwgbG9jYWxCdWYoaW5MaXN0KSkKCQl9IHsKCQkJdW5jaGVja2VkVENob29zZSh0ciwgaW5MaXN0KQoJCX0KCX0=",
  sl.annotateFunction(function (_tr, _inList) {
    /* Statements */
    return _if_3(
      _deepAllSatisfy_2(_inList, _isScalar_1),
      sl.annotateFunction(function () {
        /* Statements */
        return _tBufChoose_2(_tr, _localBuf_1(_inList));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedTChoose_2(_tr, _inList);
      }, []),
    );
  }, ["tr", "inList"]),
], [
  ["tDurationSequencer"],
  ["self", "dur"],
  "eyA6c2VsZiA6ZHVyIHwKCQl0RHV0eShkdXIsIDAuMCwgZHNlcShJbmZpbml0eSwgc2VsZikpCgl9",
  sl.annotateFunction(function (_self, _dur) {
    /* Statements */
    return _tDuty_3(_dur, 0.0, _dseq_2(Infinity, _self));
  }, ["self", "dur"]),
], [
  ["tHoldSequence"],
  ["inList", "dur"],
  "eyA6aW5MaXN0IDpkdXIgfAoJCWhvbGRTZXF1ZW5jZShpbkxpc3QsIGR1cikudHJpZzEoU2FtcGxlRHVyKCkpCgl9",
  sl.annotateFunction(function (_inList, _dur) {
    /* Statements */
    return _trig1_2(_holdSequence_2(_inList, _dur), _SampleDur_0());
  }, ["inList", "dur"]),
], [
  ["tableWindow"],
  ["trig", "dur", "bufNum"],
  "eyA6dHJpZyA6ZHVyIDpidWZOdW0gfAoJCWxldCBwaGFzZSA9IHRMaW5lKDAuMCwgYnVmRnJhbWVzKGJ1Zk51bSksIGR1ciwgdHJpZyk7CgkJYnVmUmQoMUwsIGJ1Zk51bSwgcGhhc2UsIDAuMCwgNC4wKSAvKiA0ID0gQ3ViaWMgSW50ZXJwb2xhdGlvbiAqLwoJfQ==",
  sl.annotateFunction(function (_trig, _dur, _bufNum) {
    /* Statements */
    let _phase = _tLine_4(0.0, _bufFrames_1(_bufNum), _dur, _trig);
    return _bufRd_5(1n, _bufNum, _phase, 0.0, 4.0);
  }, ["trig", "dur", "bufNum"]),
], [
  ["tr"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJpZyhzZWxmLCBzYW1wbGVEdXIoKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _trig_2(_self, _sampleDur_0());
  }, ["self"]),
], [
  ["tr1"],
  ["self"],
  "eyA6c2VsZiB8CgkJdHJpZzEoc2VsZiwgc2FtcGxlRHVyKCkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _trig1_2(_self, _sampleDur_0());
  }, ["self"]),
], [
  ["wrapOut"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLldyYXBPdXQoX2J1c09mZnNldF8xKF9zZWxmKSwgX3NlbGYpOz4KCX0=",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    return sc.WrapOut(_busOffset_1(_self), _self);
  }, ["self"]),
], [
  ["zeroBuf"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiA8ISBjbGVhckJ1ZihzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _lessThanSignExclamationMark_2(_self, _clearBuf_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(
  ["Float", "Fraction", "Integer", "List", "Ugen"],
  "PseudoUgens",
  [[
    ["Env"],
    ["levels", "times", "curves", "releaseNode", "loopNode", "offset"],
    "eyA6bGV2ZWxzIDp0aW1lcyA6Y3VydmVzIDpyZWxlYXNlTm9kZSA6bG9vcE5vZGUgOm9mZnNldCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIG5ldyBzYy5FbnYoX2xldmVscywgX3RpbWVzLCBfY3VydmVzLCBfcmVsZWFzZU5vZGUsIF9sb29wTm9kZSwgX29mZnNldCk7PgoJfQ==",
    sl.annotateFunction(
      function (_levels, _times, _curves, _releaseNode, _loopNode, _offset) {
        /* Primitive */
        return new sc.Env(
          _levels,
          _times,
          _curves,
          _releaseNode,
          _loopNode,
          _offset,
        );
      },
      ["levels", "times", "curves", "releaseNode", "loopNode", "offset"],
    ),
  ], [
    ["adsr"],
    ["gate", "attackTime", "decayTime", "sustainLevel", "releaseTime", "curve"],
    "eyA6Z2F0ZSA6YXR0YWNrVGltZSA6ZGVjYXlUaW1lIDpzdXN0YWluTGV2ZWwgOnJlbGVhc2VUaW1lIDpjdXJ2ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkFkc3IoX2dhdGUsIF9hdHRhY2tUaW1lLCBfZGVjYXlUaW1lLCBfc3VzdGFpbkxldmVsLCBfcmVsZWFzZVRpbWUsIF9jdXJ2ZSk7PgoJfQ==",
    sl.annotateFunction(
      function (
        _gate,
        _attackTime,
        _decayTime,
        _sustainLevel,
        _releaseTime,
        _curve,
      ) {
        /* Primitive */
        return sc.Adsr(
          _gate,
          _attackTime,
          _decayTime,
          _sustainLevel,
          _releaseTime,
          _curve,
        );
      },
      [
        "gate",
        "attackTime",
        "decayTime",
        "sustainLevel",
        "releaseTime",
        "curve",
      ],
    ),
  ], [
    ["asr"],
    ["gate", "attackTime", "releaseTime", "curve"],
    "eyA6Z2F0ZSA6YXR0YWNrVGltZSA6cmVsZWFzZVRpbWUgOmN1cnZlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQXNyKF9nYXRlLCBfYXR0YWNrVGltZSwgX3JlbGVhc2VUaW1lLCBfY3VydmUpOz4KCX0=",
    sl.annotateFunction(function (_gate, _attackTime, _releaseTime, _curve) {
      /* Primitive */
      return sc.Asr(_gate, _attackTime, _releaseTime, _curve);
    }, ["gate", "attackTime", "releaseTime", "curve"]),
  ], [
    ["audioIn"],
    ["channelsList"],
    "eyA6Y2hhbm5lbHNMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQXVkaW9JbihfY2hhbm5lbHNMaXN0KTs+Cgl9",
    sl.annotateFunction(function (_channelsList) {
      /* Primitive */
      return sc.AudioIn(_channelsList);
    }, ["channelsList"]),
  ], [
    ["bHiPass4"],
    ["in", "freq", "rq"],
    "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkhpUGFzczQoX2luLCBfZnJlcSwgX3JxKTs+Cgl9",
    sl.annotateFunction(function (_in, _freq, _rq) {
      /* Primitive */
      return sc.BHiPass4(_in, _freq, _rq);
    }, ["in", "freq", "rq"]),
  ], [
    ["bLowPass4"],
    ["in", "freq", "rq"],
    "eyA6aW4gOmZyZXEgOnJxIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQkxvd1Bhc3M0KF9pbiwgX2ZyZXEsIF9ycSk7PgoJfQ==",
    sl.annotateFunction(function (_in, _freq, _rq) {
      /* Primitive */
      return sc.BLowPass4(_in, _freq, _rq);
    }, ["in", "freq", "rq"]),
  ], [
    ["bufAlloc"],
    ["numChannels", "numFrames"],
    "eyA6bnVtQ2hhbm5lbHMgOm51bUZyYW1lcyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkJ1ZkFsbG9jKF9udW1DaGFubmVscywgX251bUZyYW1lcyk7PgoJfQ==",
    sl.annotateFunction(function (_numChannels, _numFrames) {
      /* Primitive */
      return sc.BufAlloc(_numChannels, _numFrames);
    }, ["numChannels", "numFrames"]),
  ], [
    ["bufClear"],
    ["bufnum"],
    "eyA6YnVmbnVtIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmQ2xlYXIoX2J1Zm51bSk7PgoJfQ==",
    sl.annotateFunction(function (_bufnum) {
      /* Primitive */
      return sc.BufClear(_bufnum);
    }, ["bufnum"]),
  ], [
    ["bufRec"],
    ["bufnum", "reset", "inputList"],
    "eyA6YnVmbnVtIDpyZXNldCA6aW5wdXRMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmUmVjKF9idWZudW0sIF9yZXNldCwgX2lucHV0TGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _reset, _inputList) {
      /* Primitive */
      return sc.BufRec(_bufnum, _reset, _inputList);
    }, ["bufnum", "reset", "inputList"]),
  ], [
    ["bufWrite"],
    ["bufnum", "phase", "loop", "inputList"],
    "eyA6YnVmbnVtIDpwaGFzZSA6bG9vcCA6aW5wdXRMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuQnVmV3JpdGUoX2J1Zm51bSwgX3BoYXNlLCBfbG9vcCwgX2lucHV0TGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_bufnum, _phase, _loop, _inputList) {
      /* Primitive */
      return sc.BufWrite(_bufnum, _phase, _loop, _inputList);
    }, ["bufnum", "phase", "loop", "inputList"]),
  ], [
    ["changed"],
    ["input", "threshold"],
    "eyA6aW5wdXQgOnRocmVzaG9sZCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNoYW5nZWQoX2lucHV0LCBfdGhyZXNob2xkKTs+Cgl9",
    sl.annotateFunction(function (_input, _threshold) {
      /* Primitive */
      return sc.Changed(_input, _threshold);
    }, ["input", "threshold"]),
  ], [
    ["companderD"],
    ["in", "thresh", "slopeBelow", "slopeAbove", "clampTime", "relaxTime"],
    "eyA6aW4gOnRocmVzaCA6c2xvcGVCZWxvdyA6c2xvcGVBYm92ZSA6Y2xhbXBUaW1lIDpyZWxheFRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db21wYW5kZXJEKF9pbiwgX3RocmVzaCwgX3Nsb3BlQmVsb3csIF9zbG9wZUFib3ZlLCBfY2xhbXBUaW1lLCBfcmVsYXhUaW1lKTs+Cgl9",
    sl.annotateFunction(
      function (
        _in,
        _thresh,
        _slopeBelow,
        _slopeAbove,
        _clampTime,
        _relaxTime,
      ) {
        /* Primitive */
        return sc.CompanderD(
          _in,
          _thresh,
          _slopeBelow,
          _slopeAbove,
          _clampTime,
          _relaxTime,
        );
      },
      ["in", "thresh", "slopeBelow", "slopeAbove", "clampTime", "relaxTime"],
    ),
  ], [
    ["controlIn"],
    ["numChannels", "bus"],
    "eyA6bnVtQ2hhbm5lbHMgOmJ1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkNvbnRyb2xJbihfbnVtQ2hhbm5lbHMsIF9idXMpOz4KCX0=",
    sl.annotateFunction(function (_numChannels, _bus) {
      /* Primitive */
      return sc.ControlIn(_numChannels, _bus);
    }, ["numChannels", "bus"]),
  ], [
    ["controlOut"],
    ["bus", "channelsList"],
    "eyA6YnVzIDpjaGFubmVsc0xpc3QgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Db250cm9sT3V0KF9idXMsIF9jaGFubmVsc0xpc3QpOz4KCX0=",
    sl.annotateFunction(function (_bus, _channelsList) {
      /* Primitive */
      return sc.ControlOut(_bus, _channelsList);
    }, ["bus", "channelsList"]),
  ], [
    ["cutoff"],
    ["sustainTime", "releaseTime", "curve"],
    "eyA6c3VzdGFpblRpbWUgOnJlbGVhc2VUaW1lIDpjdXJ2ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkN1dG9mZihfc3VzdGFpblRpbWUsIF9yZWxlYXNlVGltZSwgX2N1cnZlKTs+Cgl9",
    sl.annotateFunction(function (_sustainTime, _releaseTime, _curve) {
      /* Primitive */
      return sc.Cutoff(_sustainTime, _releaseTime, _curve);
    }, ["sustainTime", "releaseTime", "curve"]),
  ], [
    ["delayTap"],
    ["bufnum", "delayTime"],
    "eyA6YnVmbnVtIDpkZWxheVRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5EZWxheVRhcChfYnVmbnVtLCBfZGVsYXlUaW1lKTs+Cgl9",
    sl.annotateFunction(function (_bufnum, _delayTime) {
      /* Primitive */
      return sc.DelayTap(_bufnum, _delayTime);
    }, ["bufnum", "delayTime"]),
  ], [
    ["delayWrite"],
    ["bufnum", "input"],
    "eyA6YnVmbnVtIDppbnB1dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkRlbGF5V3JpdGUoX2J1Zm51bSwgX2lucHV0KTs+Cgl9",
    sl.annotateFunction(function (_bufnum, _input) {
      /* Primitive */
      return sc.DelayWrite(_bufnum, _input);
    }, ["bufnum", "input"]),
  ], [
    ["dynRingzBank"],
    ["input", "freq", "amp", "time"],
    "eyA6aW5wdXQgOmZyZXEgOmFtcCA6dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkR5blJpbmd6QmFuayhfaW5wdXQsIF9mcmVxLCBfYW1wLCBfdGltZSk7PgoJfQ==",
    sl.annotateFunction(function (_input, _freq, _amp, _time) {
      /* Primitive */
      return sc.DynRingzBank(_input, _freq, _amp, _time);
    }, ["input", "freq", "amp", "time"]),
  ], [
    ["inFb"],
    ["numChannels", "bus"],
    "eyA6bnVtQ2hhbm5lbHMgOmJ1cyB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLkluRmIoX251bUNoYW5uZWxzLCBfYnVzKTs+Cgl9",
    sl.annotateFunction(function (_numChannels, _bus) {
      /* Primitive */
      return sc.InFb(_numChannels, _bus);
    }, ["numChannels", "bus"]),
  ], [
    ["linSeg"],
    ["gate", "coordList"],
    "eyA6Z2F0ZSA6Y29vcmRMaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluU2VnKF9nYXRlLCBfY29vcmRMaXN0KTs+Cgl9",
    sl.annotateFunction(function (_gate, _coordList) {
      /* Primitive */
      return sc.LinSeg(_gate, _coordList);
    }, ["gate", "coordList"]),
  ], [
    ["line"],
    ["start", "end", "dur"],
    "eyA6c3RhcnQgOmVuZCA6ZHVyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuTGluZShfc3RhcnQsIF9lbmQsIF9kdXIsIDAuMCk7PgoJfQ==",
    sl.annotateFunction(function (_start, _end, _dur) {
      /* Primitive */
      return sc.Line(_start, _end, _dur, 0.0);
    }, ["start", "end", "dur"]),
  ], [
    ["multiTapDelay"],
    ["timesList", "levelsList", "input"],
    "eyA6dGltZXNMaXN0IEZsb2F0VmVjdG9yIDpsZXZlbHNMaXN0IEZsb2F0VmVjdG9yIDppbnB1dCB8CgkJdW5jaGVja2VkTXVsdGlUYXBEZWxheSh0aW1lc0xpc3QsIGxldmVsc0xpc3QsIGlucHV0KQoJfQ==",
    sl.annotateFunction(function (_timesList, _levelsList, _input) {
      /* Statements */
      _timesList = _FloatVector_1(_timesList);
      _levelsList = _FloatVector_1(_levelsList);
      return _uncheckedMultiTapDelay_3(_timesList, _levelsList, _input);
    }, ["timesList", "levelsList", "input"]),
  ], [
    ["osc1"],
    ["buf", "dur"],
    "eyA6YnVmIDpkdXIgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5Pc2MxKF9idWYsIF9kdXIpOz4KCX0=",
    sl.annotateFunction(function (_buf, _dur) {
      /* Primitive */
      return sc.Osc1(_buf, _dur);
    }, ["buf", "dur"]),
  ], [
    ["perc"],
    ["trig", "attackTime", "releaseTime", "curve"],
    "eyA6dHJpZyA6YXR0YWNrVGltZSA6cmVsZWFzZVRpbWUgOmN1cnZlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuUGVyYyhfdHJpZywgX2F0dGFja1RpbWUsIF9yZWxlYXNlVGltZSwgX2N1cnZlKTs+Cgl9",
    sl.annotateFunction(function (_trig, _attackTime, _releaseTime, _curve) {
      /* Primitive */
      return sc.Perc(_trig, _attackTime, _releaseTime, _curve);
    }, ["trig", "attackTime", "releaseTime", "curve"]),
  ], [
    ["pingPongDelay"],
    ["left", "right", "maxDelayTime", "delayTime", "feedback"],
    "eyA6bGVmdCA6cmlnaHQgOm1heERlbGF5VGltZSA6ZGVsYXlUaW1lIDpmZWVkYmFjayB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlBpbmdQb25nRGVsYXkoX2xlZnQsIF9yaWdodCwgX21heERlbGF5VGltZSwgX2RlbGF5VGltZSwgX2ZlZWRiYWNrKTs+Cgl9",
    sl.annotateFunction(
      function (_left, _right, _maxDelayTime, _delayTime, _feedback) {
        /* Primitive */
        return sc.PingPongDelay(
          _left,
          _right,
          _maxDelayTime,
          _delayTime,
          _feedback,
        );
      },
      ["left", "right", "maxDelayTime", "delayTime", "feedback"],
    ),
  ], [
    ["pmOsc"],
    ["carfreq", "modfreq", "pmindex", "modphase"],
    "eyA6Y2FyZnJlcSA6bW9kZnJlcSA6cG1pbmRleCA6bW9kcGhhc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5QbU9zYyhfY2FyZnJlcSwgX21vZGZyZXEsIF9wbWluZGV4LCBfbW9kcGhhc2UpOz4KCX0=",
    sl.annotateFunction(function (_carfreq, _modfreq, _pmindex, _modphase) {
      /* Primitive */
      return sc.PmOsc(_carfreq, _modfreq, _pmindex, _modphase);
    }, ["carfreq", "modfreq", "pmindex", "modphase"]),
  ], [
    ["release"],
    ["input", "attackTime", "dur", "releaseTime"],
    "eyA6aW5wdXQgOmF0dGFja1RpbWUgOmR1ciA6cmVsZWFzZVRpbWUgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5SZWxlYXNlKF9pbnB1dCwgX2F0dGFja1RpbWUsIF9kdXIsIF9yZWxlYXNlVGltZSk7PgoJfQ==",
    sl.annotateFunction(function (_input, _attackTime, _dur, _releaseTime) {
      /* Primitive */
      return sc.Release(_input, _attackTime, _dur, _releaseTime);
    }, ["input", "attackTime", "dur", "releaseTime"]),
  ], [
    ["ringzBank"],
    ["input", "freq", "amp", "time"],
    "eyA6aW5wdXQgOmZyZXEgOmFtcCA6dGltZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlJpbmd6QmFuayhfaW5wdXQsIF9mcmVxLCBfYW1wLCBfdGltZSk7PgoJfQ==",
    sl.annotateFunction(function (_input, _freq, _amp, _time) {
      /* Primitive */
      return sc.RingzBank(_input, _freq, _amp, _time);
    }, ["input", "freq", "amp", "time"]),
  ], [
    ["select2"],
    ["predicate", "ifTrue", "ifFalse"],
    "eyA6cHJlZGljYXRlIDppZlRydWUgOmlmRmFsc2UgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5TZWxlY3QyKF9wcmVkaWNhdGUsIF9pZlRydWUsIF9pZkZhbHNlKTs+Cgl9",
    sl.annotateFunction(function (_predicate, _ifTrue, _ifFalse) {
      /* Primitive */
      return sc.Select2(_predicate, _ifTrue, _ifFalse);
    }, ["predicate", "ifTrue", "ifFalse"]),
  ], [
    ["selectX"],
    ["which", "array"],
    "eyA6d2hpY2ggOmFycmF5IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2VsZWN0WChfd2hpY2gsIF9hcnJheSk7PgoJfQ==",
    sl.annotateFunction(function (_which, _array) {
      /* Primitive */
      return sc.SelectX(_which, _array);
    }, ["which", "array"]),
  ], [
    ["sfDuration"],
    ["sfBufferList"],
    "eyA6c2ZCdWZmZXJMaXN0IHw8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2ZEdXIoX3NmQnVmZmVyTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_sfBufferList) {
      /* Primitive */
      return sc.SfDur(_sfBufferList);
    }, ["sfBufferList"]),
  ], [
    ["sfFrameCount"],
    ["sfBufferList"],
    "eyA6c2ZCdWZmZXJMaXN0IHw8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2ZGcmFtZXMoX3NmQnVmZmVyTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_sfBufferList) {
      /* Primitive */
      return sc.SfFrames(_sfBufferList);
    }, ["sfBufferList"]),
  ], [
    ["sfPlay"],
    ["sfBufferList", "rate", "trigger", "startPos", "loop"],
    "eyA6c2ZCdWZmZXJMaXN0IDpyYXRlIDp0cmlnZ2VyIDpzdGFydFBvcyA6bG9vcCB8PHByaW1pdGl2ZTogcmV0dXJuIHNjLlNmUGxheShfc2ZCdWZmZXJMaXN0LCBfcmF0ZSwgX3RyaWdnZXIsIF9zdGFydFBvcywgX2xvb3ApOz4KCX0=",
    sl.annotateFunction(
      function (_sfBufferList, _rate, _trigger, _startPos, _loop) {
        /* Primitive */
        return sc.SfPlay(_sfBufferList, _rate, _trigger, _startPos, _loop);
      },
      ["sfBufferList", "rate", "trigger", "startPos", "loop"],
    ),
  ], [
    ["sfRateScale"],
    ["sfBufferList"],
    "eyA6c2ZCdWZmZXJMaXN0IHw8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2ZSYXRlU2NhbGUoX3NmQnVmZmVyTGlzdCk7PgoJfQ==",
    sl.annotateFunction(function (_sfBufferList) {
      /* Primitive */
      return sc.SfRateScale(_sfBufferList);
    }, ["sfBufferList"]),
  ], [
    ["sfRead"],
    ["sfBufferList", "phase", "loop", "interpolation"],
    "eyA6c2ZCdWZmZXJMaXN0IDpwaGFzZSA6bG9vcCA6aW50ZXJwb2xhdGlvbiB8PHByaW1pdGl2ZTogcmV0dXJuIHNjLlNmUmVhZChfc2ZCdWZmZXJMaXN0LCBfcGhhc2UsIF9sb29wLCBfaW50ZXJwb2xhdGlvbik7PgoJfQ==",
    sl.annotateFunction(
      function (_sfBufferList, _phase, _loop, _interpolation) {
        /* Primitive */
        return sc.SfRead(_sfBufferList, _phase, _loop, _interpolation);
      },
      ["sfBufferList", "phase", "loop", "interpolation"],
    ),
  ], [
    ["sfSampleRate"],
    ["sfBufferList"],
    "eyA6c2ZCdWZmZXJMaXN0IHw8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2ZTYW1wbGVSYXRlKF9zZkJ1ZmZlckxpc3QpOz4KCX0=",
    sl.annotateFunction(function (_sfBufferList) {
      /* Primitive */
      return sc.SfSampleRate(_sfBufferList);
    }, ["sfBufferList"]),
  ], [
    ["shuf"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNodWYoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.Shuf(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["sinOscBank"],
    ["freq", "amp", "phase"],
    "eyA6ZnJlcSA6YW1wIDpwaGFzZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNpbk9zY0JhbmsoX2ZyZXEsIF9hbXAsIF9waGFzZSk7PgoJfQ==",
    sl.annotateFunction(function (_freq, _amp, _phase) {
      /* Primitive */
      return sc.SinOscBank(_freq, _amp, _phase);
    }, ["freq", "amp", "phase"]),
  ], [
    ["sine"],
    ["trig", "dur"],
    "eyA6dHJpZyA6ZHVyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU2luZShfdHJpZywgX2R1cik7PgoJfQ==",
    sl.annotateFunction(function (_trig, _dur) {
      /* Primitive */
      return sc.Sine(_trig, _dur);
    }, ["trig", "dur"]),
  ], [
    ["splay2"],
    ["inList", "spread", "level", "center", "levelComp"],
    "eyA6aW5MaXN0IDpzcHJlYWQgOmxldmVsIDpjZW50ZXIgOmxldmVsQ29tcCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlNwbGF5KF9pbkxpc3QsIF9zcHJlYWQsIF9sZXZlbCwgX2NlbnRlciwgX2xldmVsQ29tcCk7PgoJfQ==",
    sl.annotateFunction(
      function (_inList, _spread, _level, _center, _levelComp) {
        /* Primitive */
        return sc.Splay(_inList, _spread, _level, _center, _levelComp);
      },
      ["inList", "spread", "level", "center", "levelComp"],
    ),
  ], [
    ["splay2"],
    ["inList"],
    "eyA6aW5MaXN0IHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuU3BsYXkyKF9pbkxpc3QpOz4KCX0=",
    sl.annotateFunction(function (_inList) {
      /* Primitive */
      return sc.Splay2(_inList);
    }, ["inList"]),
  ], [
    ["tLine"],
    ["start", "end", "dur", "trig"],
    "eyA6c3RhcnQgOmVuZCA6ZHVyIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVExpbmUoX3N0YXJ0LCBfZW5kLCBfZHVyLCBfdHJpZyk7PgoJfQ==",
    sl.annotateFunction(function (_start, _end, _dur, _trig) {
      /* Primitive */
      return sc.TLine(_start, _end, _dur, _trig);
    }, ["start", "end", "dur", "trig"]),
  ], [
    ["twChoose"],
    ["trig", "array", "weights", "normalize"],
    "eyA6dHJpZyA6YXJyYXkgOndlaWdodHMgOm5vcm1hbGl6ZSB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlR3Q2hvb3NlKF90cmlnLCBfYXJyYXksIF93ZWlnaHRzLCBfbm9ybWFsaXplKTs+Cgl9",
    sl.annotateFunction(function (_trig, _array, _weights, _normalize) {
      /* Primitive */
      return sc.TwChoose(_trig, _array, _weights, _normalize);
    }, ["trig", "array", "weights", "normalize"]),
  ], [
    ["txLine"],
    ["start", "end", "dur", "trig"],
    "eyA6c3RhcnQgOmVuZCA6ZHVyIDp0cmlnIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVHhMaW5lKF9zdGFydCwgX2VuZCwgX2R1ciwgX3RyaWcpOz4KCX0=",
    sl.annotateFunction(function (_start, _end, _dur, _trig) {
      /* Primitive */
      return sc.TxLine(_start, _end, _dur, _trig);
    }, ["start", "end", "dur", "trig"]),
  ], [
    ["uncheckedMultiTapDelay"],
    ["timesList", "levelsList", "input"],
    "eyA6dGltZXNMaXN0IDpsZXZlbHNMaXN0IDppbnB1dCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLk11bHRpVGFwRGVsYXkoX3RpbWVzTGlzdCwgX2xldmVsc0xpc3QsIF9pbnB1dCk7PgoJfQ==",
    sl.annotateFunction(function (_timesList, _levelsList, _input) {
      /* Primitive */
      return sc.MultiTapDelay(_timesList, _levelsList, _input);
    }, ["timesList", "levelsList", "input"]),
  ], [
    ["uncheckedTChoose"],
    ["trig", "array"],
    "eyA6dHJpZyA6YXJyYXkgfAoJCTxwcmltaXRpdmU6IHJldHVybiBzYy5UQ2hvb3NlKF90cmlnLCBfYXJyYXkpOz4KCX0=",
    sl.annotateFunction(function (_trig, _array) {
      /* Primitive */
      return sc.TChoose(_trig, _array);
    }, ["trig", "array"]),
  ], [
    ["varLag"],
    ["input", "time", "curve"],
    "eyA6aW5wdXQgOnRpbWUgOmN1cnZlIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuVmFyTGFnKF9pbnB1dCwgX3RpbWUsIF9jdXJ2ZSk7PgoJfQ==",
    sl.annotateFunction(function (_input, _time, _curve) {
      /* Primitive */
      return sc.VarLag(_input, _time, _curve);
    }, ["input", "time", "curve"]),
  ], [
    ["xChoose"],
    ["repeats", "list"],
    "eyA6cmVwZWF0cyA6bGlzdCB8CgkJPHByaW1pdGl2ZTogcmV0dXJuIHNjLlhDaG9vc2UoX3JlcGVhdHMsIF9saXN0KTs+Cgl9",
    sl.annotateFunction(function (_repeats, _list) {
      /* Primitive */
      return sc.XChoose(_repeats, _list);
    }, ["repeats", "list"]),
  ], [
    ["xLine"],
    ["start", "end", "dur"],
    "eyA6c3RhcnQgOmVuZCA6ZHVyIHwKCQk8cHJpbWl0aXZlOiByZXR1cm4gc2MuWExpbmUoX3N0YXJ0LCBfZW5kLCBfZHVyLCAwLjApOz4KCX0=",
    sl.annotateFunction(function (_start, _end, _dur) {
      /* Primitive */
      return sc.XLine(_start, _end, _dur, 0.0);
    }, ["start", "end", "dur"]),
  ]],
);
