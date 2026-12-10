_declareMethodList_3(["List"], "Wavetable", [[
  ["addCosineInPlace"],
  ["self", "harmonicNumber", "amplitude", "initialPhase", "offset"],
  "eyA6c2VsZiA6aGFybW9uaWNOdW1iZXIgOmFtcGxpdHVkZSA6aW5pdGlhbFBoYXNlIDpvZmZzZXQgfAoJCXNlbGYuYWRkU2luZSEoaGFybW9uaWNOdW1iZXIsIGFtcGxpdHVkZSwgaW5pdGlhbFBoYXNlICsgMC41LnBpLCBvZmZzZXQpCgl9",
  sl.annotateFunction(
    function (_self, _harmonicNumber, _amplitude, _initialPhase, _offset) {
      /* Statements */
      return _addSineInPlace_5(
        _self,
        _harmonicNumber,
        _amplitude,
        _plusSign_2(_initialPhase, _pi_1(0.5)),
        _offset,
      );
    },
    ["self", "harmonicNumber", "amplitude", "initialPhase", "offset"],
  ),
], [
  ["addSineInPlace"],
  ["self", "harmonicNumber", "amplitude", "initialPhase", "offset"],
  "eyA6c2VsZiA6aGFybW9uaWNOdW1iZXIgOmFtcGxpdHVkZSA6aW5pdGlhbFBoYXNlIDpvZmZzZXQgfAoJCWxldCBzaXplID0gc2VsZi5zaXplOwoJCWxldCBpbmNyZW1lbnQgPSAyLnBpICogaGFybW9uaWNOdW1iZXIgLyBzaXplOwoJCWxldCBwaGFzZSA9IGluaXRpYWxQaGFzZTsKCQkxLnRvRG8oc2l6ZSkgeyA6ZWFjaCB8CgkJCXNlbGZbZWFjaF0gOj0gc2VsZltlYWNoXSArIChwaGFzZS5zaW4gKiBhbXBsaXR1ZGUgKyBvZmZzZXQpOwoJCQlwaGFzZSA6PSBwaGFzZSArIGluY3JlbWVudAoJCX0KCX0=",
  sl.annotateFunction(
    function (_self, _harmonicNumber, _amplitude, _initialPhase, _offset) {
      /* Statements */
      let _size = _size_1(_self);
      let _increment = _solidus_2(
        _asterisk_2(_pi_1(2n), _harmonicNumber),
        _size,
      );
      let _phase = _initialPhase;
      return _toDo_3(
        1n,
        _size,
        sl.annotateFunction(function (_each) {
          /* Statements */
          _putInPlace_3(
            _self,
            _each,
            _plusSign_2(
              _at_2(_self, _each),
              _plusSign_2(_asterisk_2(_sin_1(_phase), _amplitude), _offset),
            ),
          );
          return _phase = _plusSign_2(_phase, _increment);
        }, ["each"]),
      );
    },
    ["self", "harmonicNumber", "amplitude", "initialPhase", "offset"],
  ),
], [
  ["hammingWindowFill"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbFB1dCEoMC41MzgzNik7CgkJc2VsZi5hZGRTaW5lISgxLCAwLjQ2MTY0LCAtMC41LnBpLCAwKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _atAllPutInPlace_2(_self, 0.53836);
    return _addSineInPlace_5(_self, 1n, 0.46164, _pi_1(-0.5), 0n);
  }, ["self"]),
], [
  ["hannWindowFill"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbFB1dCEoMC41KTsKCQlzZWxmLmFkZFNpbmUhKDEsIDAuNSwgLTAuNS5waSwgMCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _atAllPutInPlace_2(_self, 0.5);
    return _addSineInPlace_5(_self, 1n, 0.5, _pi_1(-0.5), 0n);
  }, ["self"]),
], [
  ["sineFill"],
  ["self", "amplitudes", "phases"],
  "eyA6c2VsZiA6YW1wbGl0dWRlcyA6cGhhc2VzIHwKCQlzZWxmLmF0QWxsUHV0ISgwKTsKCQlhbXBsaXR1ZGVzLndpdGhJbmRleERvIHsgOmVhY2ggOmluZGV4IHwKCQkJc2VsZi5hZGRTaW5lIShpbmRleCwgZWFjaCwgcGhhc2VzLmF0V3JhcChpbmRleCksIDApCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _amplitudes, _phases) {
    /* Statements */
    _atAllPutInPlace_2(_self, 0n);
    return _withIndexDo_2(
      _amplitudes,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _addSineInPlace_5(
          _self,
          _index,
          _each,
          _atWrap_2(_phases, _index),
          0n,
        );
      }, ["each", "index"]),
    );
  }, ["self", "amplitudes", "phases"]),
], [
  ["welchWindowFill"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hdEFsbFB1dCEoMCk7CgkJc2VsZi5hZGRTaW5lISgwLjUsIDEsIDAsIDApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _atAllPutInPlace_2(_self, 0n);
    return _addSineInPlace_5(_self, 0.5, 1n, 0n, 0n);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Wavetable", [[
  ["gen03"],
  ["self", "xMin", "xMax", "coefficients"],
  "eyA6c2VsZiA6eE1pbiA6eE1heCA6Y29lZmZpY2llbnRzIHwKCQlsZXQgayA9IGNvZWZmaWNpZW50cy5zaXplOwoJCUludGVydmFsKHhNaW4sIHhNYXgpLmRpc2NyZXRpemUoc2VsZikgeyA6eCB8CgkJCWxldCBzdW0gPSBjb2VmZmljaWVudHNba107CgkJCShrIC0gMSkudG9CeURvKDEsIC0xKSB7IDppIHwKCQkJCXN1bSA6PSBzdW0gKiB4OwoJCQkJc3VtIDo9IHN1bSArIGNvZWZmaWNpZW50c1tpXQoJCQl9OwoJCQlzdW0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _xMin, _xMax, _coefficients) {
    /* Statements */
    let _k = _size_1(_coefficients);
    return _discretize_3(
      _Interval_2(_xMin, _xMax),
      _self,
      sl.annotateFunction(function (_x) {
        /* Statements */
        let _sum = _at_2(_coefficients, _k);
        _toByDo_4(
          _hyphenMinus_2(_k, 1n),
          1n,
          -1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            _sum = _asterisk_2(_sum, _x);
            return _sum = _plusSign_2(_sum, _at_2(_coefficients, _i));
          }, ["i"]),
        );
        return _sum;
      }, ["x"]),
    );
  }, ["self", "xMin", "xMax", "coefficients"]),
], [
  ["gen05"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgeTEgPSBhTGlzdFsxXTsKCQkyLnRvQnlEbyhhTGlzdC5zaXplLCAyKSB7IDppIHwKCQkJbGV0IG4gPSBhTGlzdFtpXTsKCQkJbGV0IHkyID0gYUxpc3RbaSArIDFdOwoJCQlsZXQgeiA9ICh5MiAvIHkxKSBeICgxLjAgLyBuKTsKCQkJbi50aW1lc1JlcGVhdCB7CgkJCQlhbnN3ZXIuYWRkISh5MSk7CgkJCQl5MSA6PSB5MSAqIHoKCQkJfTsKCQkJeTEgOj0geTIKCgkJfTsKCQkoYW5zd2VyLnNpemUgIT0gc2VsZikuaWZUcnVlIHsKCQkJc2VsZi5lcnJvcignZ2VuMDU6IGludmFsaWQgc2l6ZScsIFthTGlzdF0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _answer = [];
    let _y1 = _at_2(_aList, 1n);
    _toByDo_4(
      2n,
      _size_1(_aList),
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _n = _at_2(_aList, _i);
        let _y2 = _at_2(_aList, _plusSign_2(_i, 1n));
        let _z = _circumflexAccent_2(_solidus_2(_y2, _y1), _solidus_2(1.0, _n));
        _timesRepeat_2(
          _n,
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _y1);
            return _y1 = _asterisk_2(_y1, _z);
          }, []),
        );
        return _y1 = _y2;
      }, ["i"]),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "gen05: invalid size", [_aList]);
      }, []),
    );
    return _answer;
  }, ["self", "aList"]),
], [
  ["gen07"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgeTEgPSBhTGlzdFsxXTsKCQkyLnRvQnlEbyhhTGlzdC5zaXplLCAyKSB7IDppIHwKCQkJbGV0IG4gPSBhTGlzdFtpXTsKCQkJbGV0IHkyID0gYUxpc3RbaSArIDFdOwoJCQlsZXQgeiA9ICh5MiAtIHkxKSAvIG47CgkJCW4udGltZXNSZXBlYXQgewoJCQkJYW5zd2VyLmFkZCEoeTEpOwoJCQkJeTEgOj0geTEgKyB6CgkJCX07CgkJCXkxIDo9IHkyCgkJfTsKCQkoYW5zd2VyLnNpemUgIT0gc2VsZikuaWZUcnVlIHsKCQkJc2VsZi5lcnJvcignZ2VuMDc6IGludmFsaWQgc2l6ZScsIFthTGlzdF0pCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _answer = [];
    let _y1 = _at_2(_aList, 1n);
    _toByDo_4(
      2n,
      _size_1(_aList),
      2n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _n = _at_2(_aList, _i);
        let _y2 = _at_2(_aList, _plusSign_2(_i, 1n));
        let _z = _solidus_2(_hyphenMinus_2(_y2, _y1), _n);
        _timesRepeat_2(
          _n,
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _y1);
            return _y1 = _plusSign_2(_y1, _z);
          }, []),
        );
        return _y1 = _y2;
      }, ["i"]),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "gen07: invalid size", [_aList]);
      }, []),
    );
    return _answer;
  }, ["self", "aList"]),
], [
  ["gen09"],
  ["self", "aMatrix"],
  "eyA6c2VsZiA6YU1hdHJpeCB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZiwgMCk7CgkJYU1hdHJpeC5kbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZFNpbmUhKGVhY2hbMV0sIGVhY2hbMl0sIGVhY2hbM10uZGVncmVlc1RvUmFkaWFucywgMCkKCQl9OwoJCWFuc3dlciAvIGFuc3dlci5hYnNNYXgKCX0=",
  sl.annotateFunction(function (_self, _aMatrix) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    _do_2(
      _aMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addSineInPlace_5(
          _answer,
          _at_2(_each, 1n),
          _at_2(_each, 2n),
          _degreesToRadians_1(_at_2(_each, 3n)),
          0n,
        );
      }, ["each"]),
    );
    return _solidus_2(_answer, _absMax_1(_answer));
  }, ["self", "aMatrix"]),
], [
  ["gen10"],
  ["self", "amplitudes"],
  "eyA6c2VsZiA6YW1wbGl0dWRlcyB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZiwgMCk7CgkJbGV0IHBhcnRpYWwgPSAxOwoJCWFtcGxpdHVkZXMuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRTaW5lIShwYXJ0aWFsLCBlYWNoLCAwLCAwKTsKCQkJcGFydGlhbCA6PSBwYXJ0aWFsICsgMQoJCX07CgkJYW5zd2VyIC8gYW5zd2VyLmFic01heAoJfQ==",
  sl.annotateFunction(function (_self, _amplitudes) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    let _partial = 1n;
    _do_2(
      _amplitudes,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _addSineInPlace_5(_answer, _partial, _each, 0n, 0n);
        return _partial = _plusSign_2(_partial, 1n);
      }, ["each"]),
    );
    return _solidus_2(_answer, _absMax_1(_answer));
  }, ["self", "amplitudes"]),
], [
  ["gen11"],
  ["self", "numberOfHarmonics", "lowestHarmonic", "multiplier"],
  "eyA6c2VsZiA6bnVtYmVyT2ZIYXJtb25pY3MgOmxvd2VzdEhhcm1vbmljIDptdWx0aXBsaWVyIHwKCQlsZXQgYW5zd2VyID0gTGlzdChzZWxmLCAwKTsKCQlsZXQgcGFydGlhbCA9IGxvd2VzdEhhcm1vbmljOwoJCWxldCBhbXBsaXR1ZGUgPSAxOwoJCTEudG9EbyhudW1iZXJPZkhhcm1vbmljcykgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRDb3NpbmUhKHBhcnRpYWwsIGFtcGxpdHVkZSwgMCwgMCk7CgkJCXBhcnRpYWwgOj0gcGFydGlhbCArIDE7CgkJCWFtcGxpdHVkZSA6PSBtdWx0aXBsaWVyIF4gZWFjaAoJCX07CgkJYW5zd2VyIC8gYW5zd2VyLmFic01heAoJfQ==",
  sl.annotateFunction(
    function (_self, _numberOfHarmonics, _lowestHarmonic, _multiplier) {
      /* Statements */
      let _answer = _List_2(_self, 0n);
      let _partial = _lowestHarmonic;
      let _amplitude = 1n;
      _toDo_3(
        1n,
        _numberOfHarmonics,
        sl.annotateFunction(function (_each) {
          /* Statements */
          _addCosineInPlace_5(_answer, _partial, _amplitude, 0n, 0n);
          _partial = _plusSign_2(_partial, 1n);
          return _amplitude = _circumflexAccent_2(_multiplier, _each);
        }, ["each"]),
      );
      return _solidus_2(_answer, _absMax_1(_answer));
    },
    ["self", "numberOfHarmonics", "lowestHarmonic", "multiplier"],
  ),
], [
  ["gen13"],
  ["size", "xint", "xamp", "h0", "h"],
  "eyA6c2l6ZSA6eGludCA6eGFtcCA6aDAgOmggfAoJCWxldCBxQXJjQ29zID0geyA6eCB8CgkJCSh4ID4gMSkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCSh4IDwgLTEpLmlmIHsKCQkJCQkxLnBpCgkJCQl9IHsKCQkJCQl4LmFyY0NvcwoJCQkJfQoJCQl9CgkJfTsKCQlsZXQgYW5zd2VyID0gTGlzdChzaXplLCAwKTsKCQlsZXQgeHMgPSBJbnRlcnZhbCh4aW50Li0sIHhpbnQpLmRpc2NyZXRpemUoc2l6ZSk7CgkJKCh4YW1wICE9IDEpIHx8IChoMCAhPSAwKSkuaWZUcnVlIHsKCQkJc2l6ZS5lcnJvcignZ2VuMTM6IHhhbXAgbXVzdCBiZSAxIGFuZCBoMCBtdXN0IGJlIDAnKQoJCX07CgkJaC53aXRoSW5kZXhEbyB7IDphIDprIHwKCQkJeHMud2l0aEluZGV4RG8geyA6eCA6aW5kZXggfAoJCQkJYW5zd2VyW2luZGV4XSA6PSBhbnN3ZXJbaW5kZXhdICsgKGEgKiAocUFyY0Nvcyh4KSAqIGspLmNvcykKCQkJfQoJCX07CgkJYW5zd2VyIC8gYW5zd2VyLmFic01heAoJfQ==",
  sl.annotateFunction(function (_size, _xint, _xamp, _h0, _h) {
    /* Statements */
    let _qArcCos_1 = sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_x, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_x, -1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _pi_1(1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _arcCos_1(_x);
            }, []),
          );
        }, []),
      );
    }, ["x"]);
    sl.splArityCheck(_qArcCos_1, 1, "Initializer: _qArcCos_1");
    let _answer = _List_2(_size, 0n);
    let _xs = _discretize_2(_Interval_2(_hyphenMinus_1(_xint), _xint), _size);
    _ifTrue_2(
      _verticalLineVerticalLine_2(
        _exclamationMarkEqualsSign_2(_xamp, 1n),
        _exclamationMarkEqualsSign_2(_h0, 0n),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_size, "gen13: xamp must be 1 and h0 must be 0");
      }, []),
    );
    _withIndexDo_2(
      _h,
      sl.annotateFunction(function (_a, _k) {
        /* Statements */
        return _withIndexDo_2(
          _xs,
          sl.annotateFunction(function (_x, _index) {
            /* Statements */
            return _putInPlace_3(
              _answer,
              _index,
              _plusSign_2(
                _at_2(_answer, _index),
                _asterisk_2(_a, _cos_1(_asterisk_2(_qArcCos_1(_x), _k))),
              ),
            );
          }, ["x", "index"]),
        );
      }, ["a", "k"]),
    );
    return _solidus_2(_answer, _absMax_1(_answer));
  }, ["size", "xint", "xamp", "h0", "h"]),
], [
  ["gen16"],
  ["self", "aList"],
  "eyA6c2VsZiA6YUxpc3QgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgeTEgPSBhTGlzdFsxXTsKCQkyLnRvQnlEbyhhTGlzdC5zaXplLCAzKSB7IDppIHwKCQkJbGV0IG4gPSBhTGlzdFtpXTsKCQkJbGV0IGFscGhhID0gYUxpc3RbaSArIDFdOwoJCQlsZXQgeTIgPSBhTGlzdFtpICsgMl07CgkJCShhbHBoYSA9IDApLmlmIHsKCQkJCWxldCB6ID0gKHkyIC0geTEpIC8gbjsKCQkJCW4udGltZXNSZXBlYXQgewoJCQkJCWFuc3dlci5hZGQhKHkxKTsKCQkJCQl5MSA6PSB5MSArIHoKCQkJCX0KCQkJfSB7CgkJCQlsZXQgeiA9ICh5MiAtIHkxKSAvICgxIC0gYWxwaGEuZXhwKTsKCQkJCWxldCBiZXRhID0gYWxwaGEgLyBuOwoJCQkJbGV0IHggPSBiZXRhOwoJCQkJbi50aW1lc1JlcGVhdCB7CgkJCQkJYW5zd2VyLmFkZCEoCgkJCQkJCXkxICsgKHogKiAoMSAtIHguZXhwKSkKCQkJCQkpOwoJCQkJCXggOj0geCArIGJldGEKCQkJCX0KCQkJfTsKCQkJeTEgOj0geTIKCQl9OwoJCShhbnN3ZXIuc2l6ZSAhPSBzZWxmKS5pZlRydWUgewoJCQlzZWxmLmVycm9yKCdnZW4wNzogaW52YWxpZCBzaXplJywgW2FMaXN0XSkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _aList) {
    /* Statements */
    let _answer = [];
    let _y1 = _at_2(_aList, 1n);
    _toByDo_4(
      2n,
      _size_1(_aList),
      3n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _n = _at_2(_aList, _i);
        let _alpha = _at_2(_aList, _plusSign_2(_i, 1n));
        let _y2 = _at_2(_aList, _plusSign_2(_i, 2n));
        _if_3(
          _equalsSign_2(_alpha, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _solidus_2(_hyphenMinus_2(_y2, _y1), _n);
            return _timesRepeat_2(
              _n,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_answer, _y1);
                return _y1 = _plusSign_2(_y1, _z);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _z = _solidus_2(
              _hyphenMinus_2(_y2, _y1),
              _hyphenMinus_2(1n, _exp_1(_alpha)),
            );
            let _beta = _solidus_2(_alpha, _n);
            let _x = _beta;
            return _timesRepeat_2(
              _n,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(
                  _answer,
                  _plusSign_2(
                    _y1,
                    _asterisk_2(_z, _hyphenMinus_2(1n, _exp_1(_x))),
                  ),
                );
                return _x = _plusSign_2(_x, _beta);
              }, []),
            );
          }, []),
        );
        return _y1 = _y2;
      }, ["i"]),
    );
    _ifTrue_2(
      _exclamationMarkEqualsSign_2(_size_1(_answer), _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_3(_self, "gen07: invalid size", [_aList]);
      }, []),
    );
    return _answer;
  }, ["self", "aList"]),
], [
  ["gen19"],
  ["self", "aMatrix"],
  "eyA6c2VsZiA6YU1hdHJpeCB8CgkJbGV0IGFuc3dlciA9IExpc3Qoc2VsZiwgMCk7CgkJYU1hdHJpeC5kbyB7IDplYWNoIHwKCQkJYW5zd2VyLmFkZFNpbmUhKGVhY2hbMV0sIGVhY2hbMl0sIGVhY2hbM10uZGVncmVlc1RvUmFkaWFucywgZWFjaFs0XSkKCQl9OwoJCWFuc3dlciAvIGFuc3dlci5hYnNNYXgKCX0=",
  sl.annotateFunction(function (_self, _aMatrix) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    _do_2(
      _aMatrix,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addSineInPlace_5(
          _answer,
          _at_2(_each, 1n),
          _at_2(_each, 2n),
          _degreesToRadians_1(_at_2(_each, 3n)),
          _at_2(_each, 4n),
        );
      }, ["each"]),
    );
    return _solidus_2(_answer, _absMax_1(_answer));
  }, ["self", "aMatrix"]),
], [
  ["gen20"],
  ["self", "window", "max", "coefficients"],
  "eyA6c2VsZiA6d2luZG93IDptYXggOmNvZWZmaWNpZW50cyB8CgkJKC0wLjUgLS0gMC41KS5kaXNjcmV0aXplKAoJCQlzZWxmLAoJCQl3aW5kb3cuY2FzZU9mKAoJCQkJWwoJCQkJCTEgLT4geyBoYW1taW5nV2luZG93LzEgfSwKCQkJCQkyIC0+IHsgaGFubldpbmRvdy8xIH0sCgkJCQkJMyAtPiB7IGJhcnRsZXR0V2luZG93LzEgfSwKCQkJCQk0IC0+IHsgYmxhY2ttYW5XaW5kb3cvMSB9LAoJCQkJCTUgLT4geyBibGFja21hbkhhcnJpc1dpbmRvdy8xIH0sCgkJCQkJNiAtPiB7CgkJCQkJCWxldCBzaWdtYSA9IGNvZWZmaWNpZW50c1sxXSAqIDAuMTsKCQkJCQkJeyA6eCB8CgkJCQkJCQl4LmdhdXNzaWFuV2luZG93KHNpZ21hKQoJCQkJCQl9CgkJCQkJfSwKCQkJCQk3IC0+IHsKCQkJCQkJbGV0IGFscGhhID0gY29lZmZpY2llbnRzWzFdOwoJCQkJCQl7IDp4IHwKCQkJCQkJCXgua2Fpc2VyV2luZG93KGFscGhhKQoJCQkJCQl9CgkJCQkJfSwKCQkJCQk4IC0+IHsgZGlyaWNobGV0V2luZG93V2luZG93LzEgfSwKCQkJCQk5IC0+IHsKCQkJCQkJbGV0IGFscGhhID0gY29lZmZpY2llbnRzWzFdOwoJCQkJCQl7IDp4IHwKCQkJCQkJCXguc2luY1dpbmRvdyhhbHBoYSkKCQkJCQkJfQoJCQkJCX0KCQkJCV0KCQkJKSB7CgkJCQlzZWxmLmVycm9yKCdnZW4yMDogdW5rbm93biB3aW5kb3cnKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _window, _max, _coefficients) {
    /* Statements */
    return _discretize_3(
      _hyphenMinusHyphenMinus_2(-0.5, 0.5),
      _self,
      _caseOf_3(
        _window,
        [
          _hyphenMinusGreaterThanSign_2(
            1n,
            sl.annotateFunction(function () {
              /* Statements */
              return _hammingWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            2n,
            sl.annotateFunction(function () {
              /* Statements */
              return _hannWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            3n,
            sl.annotateFunction(function () {
              /* Statements */
              return _bartlettWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            4n,
            sl.annotateFunction(function () {
              /* Statements */
              return _blackmanWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            5n,
            sl.annotateFunction(function () {
              /* Statements */
              return _blackmanHarrisWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            6n,
            sl.annotateFunction(function () {
              /* Statements */
              let _sigma = _asterisk_2(_at_2(_coefficients, 1n), 0.1);
              return sl.annotateFunction(function (_x) {
                /* Statements */
                return _gaussianWindow_2(_x, _sigma);
              }, ["x"]);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            7n,
            sl.annotateFunction(function () {
              /* Statements */
              let _alpha = _at_2(_coefficients, 1n);
              return sl.annotateFunction(function (_x) {
                /* Statements */
                return _kaiserWindow_2(_x, _alpha);
              }, ["x"]);
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            8n,
            sl.annotateFunction(function () {
              /* Statements */
              return _dirichletWindowWindow_1;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            9n,
            sl.annotateFunction(function () {
              /* Statements */
              let _alpha = _at_2(_coefficients, 1n);
              return sl.annotateFunction(function (_x) {
                /* Statements */
                return _sincWindow_2(_x, _alpha);
              }, ["x"]);
            }, []),
          ),
        ],
        sl.annotateFunction(function () {
          /* Statements */
          return _error_2(_self, "gen20: unknown window");
        }, []),
      ),
    );
  }, ["self", "window", "max", "coefficients"]),
], [
  ["sineTable"],
  ["self", "amplitudes", "phases"],
  "eyA6c2VsZiA6YW1wbGl0dWRlcyA6cGhhc2VzIHwKCQlsZXQgYW5zd2VyID0gTGlzdChzZWxmLCAwKTsKCQlhbnN3ZXIuc2luZUZpbGwoYW1wbGl0dWRlcywgcGhhc2VzKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _amplitudes, _phases) {
    /* Statements */
    let _answer = _List_2(_self, 0n);
    _sineFill_3(_answer, _amplitudes, _phases);
    return _answer;
  }, ["self", "amplitudes", "phases"]),
]]);
