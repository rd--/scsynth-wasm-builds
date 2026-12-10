_declareMethodList_3(["@Collection"], "ScLang", [[
  ["powersetBitwise"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSAxTC5iaXRTaGlmdChzZWxmLnNpemUpIC0gMUw7CgkJMEwudG9Db2xsZWN0KGspIHsgOmVhY2ggfAoJCQlsZXQgaW5kZXggPSAwTDsKCQkJc2VsZi5zZWxlY3QgeyA6ZWxlbSB8CgkJCQlpbmRleCA6PSBpbmRleCArIDFMOwoJCQkJZWFjaC5iaXRBdChpbmRleCkgPSAxTAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _hyphenMinus_2(_bitShift_2(1n, _size_1(_self)), 1n);
    return _toCollect_3(
      0n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _index = 0n;
        return _select_2(
          _self,
          sl.annotateFunction(function (_elem) {
            /* Statements */
            _index = _plusSign_2(_index, 1n);
            return _equalsSign_2(_bitAt_2(_each, _index), 1n);
          }, ["elem"]),
        );
      }, ["each"]),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["@Number"], "ScLang", [[
  ["ampComp"],
  ["freq", "root", "exp"],
  "eyA6ZnJlcSA6cm9vdCA6ZXhwIHwKCQkocm9vdCAvIGZyZXEpIF4gZXhwCgl9",
  sl.annotateFunction(function (_freq, _root, _exp) {
    /* Statements */
    return _circumflexAccent_2(_solidus_2(_root, _freq), _exp);
  }, ["freq", "root", "exp"]),
], [
  ["ampDb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb2cxMCAqIDIwLjAKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_log10_1(_self), 20.0);
  }, ["self"]),
], [
  ["centsRatio", "CentsRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyAxMDAuMCkubWlkaVJhdGlvCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _midiRatio_1(_solidus_2(_self, 100.0));
  }, ["self"]),
], [
  ["cpsMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyA0NDAuMCkubG9nMiAqIDEyLjAgKyA2OS4wCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(
      _asterisk_2(_log2_1(_solidus_2(_self, 440.0)), 12.0),
      69.0,
    );
  }, ["self"]),
], [
  ["cpsOct", "CpsOct"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgLyA0NDAuMCkubG9nMiArIDQuNzUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _plusSign_2(_log2_1(_solidus_2(_self, 440.0)), 4.75);
  }, ["self"]),
], [
  ["curveLin"],
  ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCA6Y3VydmUgfAoJCShzZWxmIDw9IGluTWluKS5pZiB7CgkJCW91dE1pbgoJCX0gewoJCQkoc2VsZiA+PSBpbk1heCkuaWYgewoJCQkJb3V0TWF4CgkJCX0gewoJCQkJKGN1cnZlLmFicyA8IDAuMDAxKS5pZiB7CgkJCQkJKHNlbGYgLSBpbk1pbikgLyAoaW5NYXggLSBpbk1pbikgKiAob3V0TWF4IC0gb3V0TWluKSArIG91dE1pbgoJCQkJfSB7CgkJCQkJbGV0IGdyb3cgPSBjdXJ2ZS5leHA7CgkJCQkJbGV0IGEgPSBpbk1heCAtIGluTWluIC8gKDEuMCAtIGdyb3cpOwoJCQkJCWxldCBiID0gaW5NaW4gKyBhOwoJCQkJCSgoYiAtIHNlbGYpIC8gYSkubG9nICogKG91dE1heCAtIG91dE1pbikgLyBjdXJ2ZSArIG91dE1pbgoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(
    function (_self, _inMin, _inMax, _outMin, _outMax, _curve) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_self, _inMin),
        sl.annotateFunction(function () {
          /* Statements */
          return _outMin;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSignEqualsSign_2(_self, _inMax),
            sl.annotateFunction(function () {
              /* Statements */
              return _outMax;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_abs_1(_curve), 0.001),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _asterisk_2(
                      _solidus_2(
                        _hyphenMinus_2(_self, _inMin),
                        _hyphenMinus_2(_inMax, _inMin),
                      ),
                      _hyphenMinus_2(_outMax, _outMin),
                    ),
                    _outMin,
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _grow = _exp_1(_curve);
                  let _a = _solidus_2(
                    _hyphenMinus_2(_inMax, _inMin),
                    _hyphenMinus_2(1.0, _grow),
                  );
                  let _b = _plusSign_2(_inMin, _a);
                  return _plusSign_2(
                    _solidus_2(
                      _asterisk_2(
                        _log_1(_solidus_2(_hyphenMinus_2(_b, _self), _a)),
                        _hyphenMinus_2(_outMax, _outMin),
                      ),
                      _curve,
                    ),
                    _outMin,
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    },
    ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  ),
], [
  ["dbAmp"],
  ["self"],
  "eyA6c2VsZiB8CgkJMTAuMCBeIChzZWxmICogMC4wNSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(10.0, _asterisk_2(_self, 0.05));
  }, ["self"]),
], [
  ["difSqr"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJKHNlbGYgKiBzZWxmKSAtIChhTnVtYmVyICogYU51bWJlcikKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _hyphenMinus_2(
      _asterisk_2(_self, _self),
      _asterisk_2(_aNumber, _aNumber),
    );
  }, ["self", "aNumber"]),
], [
  ["distort"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZiAvICgxLjAgKyBzZWxmLmFicykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidus_2(_self, _plusSign_2(1.0, _abs_1(_self)));
  }, ["self"]),
], [
  ["expExp"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJKHNlbGYgPD0gaW5NaW4pLmlmIHsKCQkJb3V0TWluCgkJfSB7CgkJCShzZWxmID49IGluTWF4KS5pZiB7CgkJCQlvdXRNYXgKCQkJfSB7CgkJCQkob3V0TWF4IC8gb3V0TWluKSBeICgoc2VsZiAvIGluTWluKS5sb2cgLyAoaW5NYXggLyBpbk1pbikubG9nKSAqIG91dE1pbgoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, _inMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _outMin;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_self, _inMax),
          sl.annotateFunction(function () {
            /* Statements */
            return _outMax;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _circumflexAccent_2(
                _solidus_2(_outMax, _outMin),
                _solidus_2(
                  _log_1(_solidus_2(_self, _inMin)),
                  _log_1(_solidus_2(_inMax, _inMin)),
                ),
              ),
              _outMin,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["expLin"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJKHNlbGYgPD0gaW5NaW4pLmlmIHsKCQkJb3V0TWluCgkJfSB7CgkJCShzZWxmID49IGluTWF4KS5pZiB7CgkJCQlvdXRNYXgKCQkJfSB7CgkJCQkoc2VsZiAvIGluTWluKS5sb2cgLyAoaW5NYXggLyBpbk1pbikubG9nICogKG91dE1heCAtIG91dE1pbikgKyBvdXRNaW4KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, _inMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _outMin;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_self, _inMax),
          sl.annotateFunction(function () {
            /* Statements */
            return _outMax;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _asterisk_2(
                _solidus_2(
                  _log_1(_solidus_2(_self, _inMin)),
                  _log_1(_solidus_2(_inMax, _inMin)),
                ),
                _hyphenMinus_2(_outMax, _outMin),
              ),
              _outMin,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["fold"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQkoc2VsZiA+PSBsbyAmIHsKCQkJc2VsZiA8IGhpCgkJfSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCWxldCB4ID0gc2VsZiAtIGxvOwoJCQlsZXQgcmFuZ2UgPSBoaSAtIGxvOwoJCQlsZXQgdHdpY2VSYW5nZSA9IHJhbmdlICsgcmFuZ2U7CgkJCWxldCBjID0geCAtICh0d2ljZVJhbmdlICogKHggLyB0d2ljZVJhbmdlKS5mbG9vcik7CgkJCShjID49IHJhbmdlKS5pZlRydWUgewoJCQkJYyA6PSB0d2ljZVJhbmdlIC0gYwoJCQl9OwoJCQljICsgbG8KCQl9Cgl9",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _if_3(
      _ampersand_2(
        _greaterThanSignEqualsSign_2(_self, _lo),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSign_2(_self, _hi);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _hyphenMinus_2(_self, _lo);
        let _range = _hyphenMinus_2(_hi, _lo);
        let _twiceRange = _plusSign_2(_range, _range);
        let _c = _hyphenMinus_2(
          _x,
          _asterisk_2(_twiceRange, _floor_1(_solidus_2(_x, _twiceRange))),
        );
        _ifTrue_2(
          _greaterThanSignEqualsSign_2(_c, _range),
          sl.annotateFunction(function () {
            /* Statements */
            return _c = _hyphenMinus_2(_twiceRange, _c);
          }, []),
        );
        return _plusSign_2(_c, _lo);
      }, []),
    );
  }, ["self", "lo", "hi"]),
], [
  ["foldOnce"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQkoc2VsZiA+PSBoaSkuaWYgewoJCQloaSArIGhpIC0gc2VsZgoJCX0gewoJCQkoc2VsZiA8IGxvKS5pZiB7CgkJCQlsbyArIGxvIC0gc2VsZgoJCQl9IHsKCQkJCShzZWxmID0gaGkpLmlmIHsKCQkJCQlsbwoJCQkJfSB7CgkJCQkJc2VsZgoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _if_3(
      _greaterThanSignEqualsSign_2(_self, _hi),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(_plusSign_2(_hi, _hi), _self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, _lo),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_plusSign_2(_lo, _lo), _self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_self, _hi),
              sl.annotateFunction(function () {
                /* Statements */
                return _lo;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _self;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "lo", "hi"]),
], [
  ["hypotenuseApproximate"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5hYnMgKyBhTnVtYmVyLmFicyAtICgoMi4wLnNxcnQgLSAxLjApICogc2VsZi5hYnMubWluKGFOdW1iZXIuYWJzKSkKCX0=",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _hyphenMinus_2(
      _plusSign_2(_abs_1(_self), _abs_1(_aNumber)),
      _asterisk_2(
        _hyphenMinus_2(_sqrt_1(2.0), 1.0),
        _min_2(_abs_1(_self), _abs_1(_aNumber)),
      ),
    );
  }, ["self", "aNumber"]),
], [
  ["isExclusivelyBetween"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQlsbyA8IHNlbGYgJiB7CgkJCXNlbGYgPCBoaQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _ampersand_2(
      _lessThanSign_2(_lo, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_self, _hi);
      }, []),
    );
  }, ["self", "lo", "hi"]),
], [
  ["isInclusivelyBetween"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQlsbyA8PSBzZWxmICYgewoJCQlzZWxmIDw9IGhpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_lo, _self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_self, _hi);
      }, []),
    );
  }, ["self", "lo", "hi"]),
], [
  ["linCurve"],
  ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCA6Y3VydmUgfAoJCShzZWxmIDw9IGluTWluKS5pZiB7CgkJCW91dE1pbgoJCX0gewoJCQkoc2VsZiA+PSBpbk1heCkuaWYgewoJCQkJb3V0TWF4CgkJCX0gewoJCQkJKGN1cnZlLmFicyA8IDAuMDAxKS5pZiB7CgkJCQkJKHNlbGYgLSBpbk1pbikgLyAoaW5NYXggLSBpbk1pbikgKiAob3V0TWF4IC0gb3V0TWluKSArIG91dE1pbgoJCQkJfSB7CgkJCQkJbGV0IGdyb3cgPSBjdXJ2ZS5leHA7CgkJCQkJbGV0IGEgPSBvdXRNYXggLSBvdXRNaW4gLyAoMS4wIC0gZ3Jvdyk7CgkJCQkJbGV0IGIgPSBvdXRNaW4gKyBhOwoJCQkJCWxldCBzY2FsZWQgPSAoc2VsZiAtIGluTWluKSAvIChpbk1heCAtIGluTWluKTsKCQkJCQliIC0gKGEgKiAoZ3JvdyBeIHNjYWxlZCkpCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(
    function (_self, _inMin, _inMax, _outMin, _outMax, _curve) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_self, _inMin),
        sl.annotateFunction(function () {
          /* Statements */
          return _outMin;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _greaterThanSignEqualsSign_2(_self, _inMax),
            sl.annotateFunction(function () {
              /* Statements */
              return _outMax;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _lessThanSign_2(_abs_1(_curve), 0.001),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _asterisk_2(
                      _solidus_2(
                        _hyphenMinus_2(_self, _inMin),
                        _hyphenMinus_2(_inMax, _inMin),
                      ),
                      _hyphenMinus_2(_outMax, _outMin),
                    ),
                    _outMin,
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _grow = _exp_1(_curve);
                  let _a = _solidus_2(
                    _hyphenMinus_2(_outMax, _outMin),
                    _hyphenMinus_2(1.0, _grow),
                  );
                  let _b = _plusSign_2(_outMin, _a);
                  let _scaled = _solidus_2(
                    _hyphenMinus_2(_self, _inMin),
                    _hyphenMinus_2(_inMax, _inMin),
                  );
                  return _hyphenMinus_2(
                    _b,
                    _asterisk_2(_a, _circumflexAccent_2(_grow, _scaled)),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    },
    ["self", "inMin", "inMax", "outMin", "outMax", "curve"],
  ),
], [
  ["linExp"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJKHNlbGYgPD0gaW5NaW4pLmlmIHsKCQkJb3V0TWluCgkJfSB7CgkJCShzZWxmID49IGluTWF4KS5pZiB7CgkJCQlvdXRNYXgKCQkJfSB7CgkJCQkob3V0TWF4IC8gb3V0TWluKSBeICgoc2VsZiAtIGluTWluKSAvIChpbk1heCAtIGluTWluKSkgKiBvdXRNaW4KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, _inMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _outMin;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_self, _inMax),
          sl.annotateFunction(function () {
            /* Statements */
            return _outMax;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _circumflexAccent_2(
                _solidus_2(_outMax, _outMin),
                _solidus_2(
                  _hyphenMinus_2(_self, _inMin),
                  _hyphenMinus_2(_inMax, _inMin),
                ),
              ),
              _outMin,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["linExpFromTo"],
  ["self", "lo", "hi"],
  "eyA6c2VsZiA6bG8gOmhpIHwKCQlsbyAqICgoaGkgLyBsbykubG9nICogc2VsZikuZXhwCgl9",
  sl.annotateFunction(function (_self, _lo, _hi) {
    /* Statements */
    return _asterisk_2(
      _lo,
      _exp_1(_asterisk_2(_log_1(_solidus_2(_hi, _lo)), _self)),
    );
  }, ["self", "lo", "hi"]),
], [
  ["linLin"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJKHNlbGYgPD0gaW5NaW4pLmlmIHsKCQkJb3V0TWluCgkJfSB7CgkJCShzZWxmID49IGluTWF4KS5pZiB7CgkJCQlvdXRNYXgKCQkJfSB7CgkJCQkoc2VsZiAtIGluTWluKSAvIChpbk1heCAtIGluTWluKSAqIChvdXRNYXggLSBvdXRNaW4pICsgb3V0TWluCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_self, _inMin),
      sl.annotateFunction(function () {
        /* Statements */
        return _outMin;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSignEqualsSign_2(_self, _inMax),
          sl.annotateFunction(function () {
            /* Statements */
            return _outMax;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(
              _asterisk_2(
                _solidus_2(
                  _hyphenMinus_2(_self, _inMin),
                  _hyphenMinus_2(_inMax, _inMin),
                ),
                _hyphenMinus_2(_outMax, _outMin),
              ),
              _outMin,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["midiCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJNDQwLjAgKiAoMi4wIF4gKChzZWxmIC0gNjkuMCkgLyAxMi4wKSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      440.0,
      _circumflexAccent_2(2.0, _solidus_2(_hyphenMinus_2(_self, 69.0), 12.0)),
    );
  }, ["self"]),
], [
  ["midiRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJMi4wIF4gKHNlbGYgLyAxMi4wKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circumflexAccent_2(2.0, _solidus_2(_self, 12.0));
  }, ["self"]),
], [
  ["nextPowerOf"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJbGV0IGV4cG9uZW50ID0gc2VsZi5sb2coYmFzZSkuY2VpbGluZzsKCQliYXNlIF4gZXhwb25lbnQKCX0=",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    let _exponent = _ceiling_1(_log_2(_self, _base));
    return _circumflexAccent_2(_base, _exponent);
  }, ["self", "base"]),
], [
  ["octCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJNDQwLjAgKiAoMi4wIF4gKHNlbGYgLSA0Ljc1KSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(
      440.0,
      _circumflexAccent_2(2.0, _hyphenMinus_2(_self, 4.75)),
    );
  }, ["self"]),
], [
  ["previousPowerOf"],
  ["self", "base"],
  "eyA6c2VsZiA6YmFzZSB8CgkJYmFzZSBeIChzZWxmLmxvZyhiYXNlKS5jZWlsaW5nIC0gMS4wKQoJfQ==",
  sl.annotateFunction(function (_self, _base) {
    /* Statements */
    return _circumflexAccent_2(
      _base,
      _hyphenMinus_2(_ceiling_1(_log_2(_self, _base)), 1.0),
    );
  }, ["self", "base"]),
], [
  ["ratioCents", "RatioCents"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYXRpb01pZGkgKiAxMDAuMAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(_ratioMidi_1(_self), 100.0);
  }, ["self"]),
], [
  ["ratioMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJMTIuMCAqIHNlbGYubG9nMgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(12.0, _log2_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "ScLang", [[
  ["binaryDigits"],
  ["self", "numDigits"],
  "eyA6c2VsZiA6bnVtRGlnaXRzIHwKCQlsZXQgYW5zd2VyID0gW107CgkJMEwudG9EbyhudW1EaWdpdHMgLSAxTCkgeyA6aSB8CgkJCWFuc3dlci5hZGRGaXJzdCEoc2VsZi5iaXRTaGlmdFJpZ2h0KGkpLmJpdEFuZCgxTCkpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _numDigits) {
    /* Statements */
    let _answer = [];
    _toDo_3(
      0n,
      _hyphenMinus_2(_numDigits, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _addFirstInPlace_2(
          _answer,
          _bitAnd_2(_bitShiftRight_2(_self, _i), 1n),
        );
      }, ["i"]),
    );
    return _answer;
  }, ["self", "numDigits"]),
]]);
_declareMethodList_3(["Function"], "ScLang", [[
  ["exclamationMarkAsterisk"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoc2VsZiAhIGFuSW50ZWdlcikucHJvZHVjdAoJfQ==",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _product_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
], [
  ["exclamationMarkPlusSign"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQkoc2VsZiAhIGFuSW50ZWdlcikub3B0aW1pc2VkU3VtCgl9",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _optimisedSum_1(_exclamationMark_2(_self, _anInteger));
  }, ["self", "anInteger"]),
]]);
_declareMethodList_3(["@Object"], "ScLang", [[
  ["obtain"],
  ["self", "index", "default"],
  "eyA6c2VsZiA6aW5kZXggOmRlZmF1bHQgfAoJCShpbmRleCA9IDFMKS5pZiB7CgkJCXNlbGYKCQl9IHsKCQkJZGVmYXVsdAoJCX0KCX0=",
  sl.annotateFunction(function (_self, _index, _default) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_index, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _default;
      }, []),
    );
  }, ["self", "index", "default"]),
]]);
_declareMethodList_3(["@Collection"], "ScLang", [[
  ["ampDb"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGFtcERiLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _ampDb_1);
  }, ["self"]),
], [
  ["cpsMidi"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGNwc01pZGkvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _cpsMidi_1);
  }, ["self"]),
], [
  ["dbAmp"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGRiQW1wLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _dbAmp_1);
  }, ["self"]),
], [
  ["linLin"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJc2VsZi5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmxpbkxpbihpbk1pbiwgaW5NYXgsIG91dE1pbiwgb3V0TWF4KQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _linLin_5(_each, _inMin, _inMax, _outMin, _outMax);
      }, ["each"]),
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["midiCps"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1pZGlDcHMvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _midiCps_1);
  }, ["self"]),
], [
  ["midiRatio"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1pZGlSYXRpby8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _midiRatio_1);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ScLang", [[
  ["atAllBlend"],
  ["self", "indices"],
  "eyA6c2VsZiA6aW5kaWNlcyB8CgkJaW5kaWNlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzZWxmLmF0QmxlbmQoZWFjaCkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _indices) {
    /* Statements */
    return _collect_2(
      _indices,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _atBlend_2(_self, _each);
      }, ["each"]),
    );
  }, ["self", "indices"]),
], [
  ["atBlend"],
  ["self", "index"],
  "eyA6c2VsZiA6aW5kZXggfAoJCWxldCBpbmRleE1pbiA9IGluZGV4LnJvdW5kVXAgLSAxTDsKCQlzZWxmLmF0UGluKGluZGV4TWluKS5ibGVuZCgKCQkJc2VsZi5hdFBpbihpbmRleE1pbiArIDFMKSwKCQkJKGluZGV4IC0gaW5kZXhNaW4pLmFicwoJCSkKCX0=",
  sl.annotateFunction(function (_self, _index) {
    /* Statements */
    let _indexMin = _hyphenMinus_2(_roundUp_1(_index), 1n);
    return _blend_3(
      _atPin_2(_self, _indexMin),
      _atPin_2(_self, _plusSign_2(_indexMin, 1n)),
      _abs_1(_hyphenMinus_2(_index, _indexMin)),
    );
  }, ["self", "index"]),
], [
  ["clump"],
  ["self", "groupSize"],
  "eyA6c2VsZiA6Z3JvdXBTaXplIHwKCQlsZXQgYW5zd2VyID0gW107CgkJbGV0IHNlZ21lbnQgPSBbXTsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlzZWdtZW50LmFkZCEoZWFjaCk7CgkJCShzZWdtZW50LnNpemUgPj0gZ3JvdXBTaXplKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoc2VnbWVudCk7CgkJCQlzZWdtZW50IDo9IFtdCgkJCX0KCQl9OwoJCShzZWdtZW50LnNpemUgPiAwTCkuaWZUcnVlIHsKCQkJYW5zd2VyLmFkZCEoc2VnbWVudCkKCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self, _groupSize) {
    /* Statements */
    let _answer = [];
    let _segment = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _addInPlace_2(_segment, _each);
        return _ifTrue_2(
          _greaterThanSignEqualsSign_2(_size_1(_segment), _groupSize),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _segment);
            return _segment = [];
          }, []),
        );
      }, ["each"]),
    );
    _ifTrue_2(
      _greaterThanSign_2(_size_1(_segment), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_answer, _segment);
      }, []),
    );
    return _answer;
  }, ["self", "groupSize"]),
], [
  ["difSqr"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5hZGFwdFRvQ29sbGVjdGlvbkFuZEFwcGx5KHNlbGYsIGRpZlNxci8yKQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _adaptToCollectionAndApply_3(_aNumber, _self, _difSqr_2);
  }, ["self", "aNumber"]),
], [
  ["differentiate"],
  ["self"],
  "eyA6c2VsZiB8CgkJKFswTF0gKysgc2VsZikuZGlmZmVyZW5jZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _differences_1(_plusSignPlusSign_2([0n], _self));
  }, ["self"]),
], [
  ["extendToBeOfEqualSize"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxpc3RPZkxpc3RzID0gc2VsZi5jb2xsZWN0KG5lc3QvMSk7CgkJbGV0IHNpemUgPSBsaXN0T2ZMaXN0cy5jb2xsZWN0KHNpemUvMSkubWF4OwoJCWxpc3RPZkxpc3RzLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2guZXh0ZW5kV3JhcChzaXplKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _listOfLists = _collect_2(_self, _nest_1);
    let _size = _max_1(_collect_2(_listOfLists, _size_1));
    return _collect_2(
      _listOfLists,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _extendWrap_2(_each, _size);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["indexOfInBetween"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJbmlsCgkJfSB7CgkJCWxldCBpID0gc2VsZi5iaW5hcnlEZXRlY3RJbmRleCB7IDplYWNoIHwKCQkJCWVhY2ggPiBhTnVtYmVyCgkJCX07CgkJCShpID4gc2VsZi5zaXplKS5pZiB7CgkJCQlzZWxmLnNpemUKCQkJfSB7CgkJCQkoaSA9IDFMKS5pZiB7CgkJCQkJaQoJCQkJfSB7CgkJCQkJbGV0IGEgPSBzZWxmW2kgLSAxTF07CgkJCQkJbGV0IGIgPSBzZWxmW2ldOwoJCQkJCWxldCBjID0gYiAtIGE7CgkJCQkJKGMgPSAwTCkuaWYgewoJCQkJCQlpCgkJCQkJfSB7CgkJCQkJCSgoYU51bWJlciAtIGEpIC8gYykgKyBpIC0gMUwKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return null;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _i = _binaryDetectIndex_2(
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _greaterThanSign_2(_each, _aNumber);
          }, ["each"]),
        );
        return _if_3(
          _greaterThanSign_2(_i, _size_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _size_1(_self);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_i, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _i;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _a = _at_2(_self, _hyphenMinus_2(_i, 1n));
                let _b = _at_2(_self, _i);
                let _c = _hyphenMinus_2(_b, _a);
                return _if_3(
                  _equalsSign_2(_c, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _i;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      _plusSign_2(
                        _solidus_2(_hyphenMinus_2(_aNumber, _a), _c),
                        _i,
                      ),
                      1n,
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["instill"],
  ["self", "index", "item", "default"],
  "eyA6c2VsZiA6aW5kZXggOml0ZW0gOmRlZmF1bHQgfAoJCXNlbGYuY29weS5pbnN0aWxsIShpbmRleCwgaXRlbSwgZGVmYXVsdCkKCX0=",
  sl.annotateFunction(function (_self, _index, _item, _default) {
    /* Statements */
    return _instillInPlace_4(_copy_1(_self), _index, _item, _default);
  }, ["self", "index", "item", "default"]),
], [
  ["instillInPlace"],
  ["self", "index", "item", "default"],
  "eyA6c2VsZiA6aW5kZXggOml0ZW0gOmRlZmF1bHQgfAoJCShpbmRleCAtIHNlbGYuc2l6ZSkudGltZXNSZXBlYXQgewoJCQlzZWxmLmFkZCEoZGVmYXVsdCkKCQl9OwoJCXNlbGZbaW5kZXhdIDo9IGl0ZW07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _index, _item, _default) {
    /* Statements */
    _timesRepeat_2(
      _hyphenMinus_2(_index, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_self, _default);
      }, []),
    );
    _putInPlace_3(_self, _index, _item);
    return _self;
  }, ["self", "index", "item", "default"]),
], [
  ["integrate"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCWxldCBzdW0gPSAwTDsKCQlzZWxmLmRvIHsgOmVhY2ggfAoJCQlzdW0gOj0gc3VtICsgZWFjaDsKCQkJYW5zd2VyLmFkZCEoc3VtKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    let _sum = 0n;
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        _sum = _plusSign_2(_sum, _each);
        return _addInPlace_2(_answer, _sum);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["keep"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJc2VsZi5maXJzdChuKQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _first_2(_self, _n);
  }, ["self", "n"]),
], [
  ["keepAtMost"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJKG4gPiBzZWxmLnNpemUpLmlmIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmLmtlZXAobikKCQl9Cgl9",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_n, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _keep_2(_self, _n);
      }, []),
    );
  }, ["self", "n"]),
], [
  ["keepLast"],
  ["self", "n"],
  "eyA6c2VsZiA6biB8CgkJbGV0IHNpemUgPSBzZWxmLnNpemU7CgkJc2VsZi5jb3B5RnJvbVRvKHNpemUgLSBuLCBzaXplKQoJfQ==",
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    let _size = _size_1(_self);
    return _copyFromTo_3(_self, _hyphenMinus_2(_size, _n), _size);
  }, ["self", "n"]),
], [
  ["linExp"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJc2VsZi53aXRoV2l0aFdpdGhXaXRoQ29sbGVjdCgKCQkJaW5NaW4ubmVzdCwgaW5NYXgubmVzdCwgb3V0TWluLm5lc3QsIG91dE1heC5uZXN0LCBsaW5FeHAvNQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _withWithWithWithCollect_6(
      _self,
      _nest_1(_inMin),
      _nest_1(_inMax),
      _nest_1(_outMin),
      _nest_1(_outMax),
      _linExp_5,
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["linLin"],
  ["self", "inMin", "inMax", "outMin", "outMax"],
  "eyA6c2VsZiA6aW5NaW4gOmluTWF4IDpvdXRNaW4gOm91dE1heCB8CgkJc2VsZi53aXRoV2l0aFdpdGhXaXRoQ29sbGVjdCgKCQkJaW5NaW4ubmVzdCwgaW5NYXgubmVzdCwgb3V0TWluLm5lc3QsIG91dE1heC5uZXN0LCBsaW5MaW4vNQoJCSkKCX0=",
  sl.annotateFunction(function (_self, _inMin, _inMax, _outMin, _outMax) {
    /* Statements */
    return _withWithWithWithCollect_6(
      _self,
      _nest_1(_inMin),
      _nest_1(_inMax),
      _nest_1(_outMin),
      _nest_1(_outMax),
      _linLin_5,
    );
  }, ["self", "inMin", "inMax", "outMin", "outMax"]),
], [
  ["multipleChannelExpand"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0VtcHR5LmlmIHsKCQkJW1tdXQoJCX0gewoJCQlsZXQgbGlzdE9mTGlzdHMgPSBzZWxmLmNvbGxlY3QobmVzdC8xKTsKCQkJbGV0IGsgPSBsaXN0T2ZMaXN0cy5jb2xsZWN0KHNpemUvMSkubWF4OwoJCQkxTC50b0NvbGxlY3QoaykgeyA6aW5kZXggfAoJCQkJbGlzdE9mTGlzdHMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQllYWNoLmF0V3JhcChpbmRleCkKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return [[]];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _listOfLists = _collect_2(_self, _nest_1);
        let _k = _max_1(_collect_2(_listOfLists, _size_1));
        return _toCollect_3(
          1n,
          _k,
          sl.annotateFunction(function (_index) {
            /* Statements */
            return _collect_2(
              _listOfLists,
              sl.annotateFunction(function (_each) {
                /* Statements */
                return _atWrap_2(_each, _index);
              }, ["each"]),
            );
          }, ["index"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["obtain"],
  ["self", "index", "default"],
  "eyA6c2VsZiA6aW5kZXggOmRlZmF1bHQgfAoJCShpbmRleCA+IHNlbGYuc2l6ZSkuaWYgewoJCQlkZWZhdWx0CgkJfSB7CgkJCXNlbGZbaW5kZXhdCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _index, _default) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_index, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _default;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _at_2(_self, _index);
      }, []),
    );
  }, ["self", "index", "default"]),
], [
  ["pyramid"],
  ["self", "patternType"],
  "eyA6c2VsZiA6cGF0dGVyblR5cGUgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgbGFzdEluZGV4ID0gc2VsZi5zaXplOwoJCXBhdHRlcm5UeXBlLmNhc2VPZigKCQkJWwoJCQkJMUwgLT4gewoJCQkJCTFMLnRvRG8obGFzdEluZGV4KSB7IDppIHwKCQkJCQkJYW5zd2VyLmFkZEFsbCEoc2VsZi5jb3B5RnJvbVRvKDFMLCBpKSkKCQkJCQl9CgkJCQl9LAoJCQkJMkwgLT4gewoJCQkJCWxhc3RJbmRleC5kb3duVG9EbygxTCkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGRBbGwhKHNlbGYuY29weUZyb21UbyhpLCBsYXN0SW5kZXgpKQoJCQkJCX0KCQkJCX0sCgkJCQkzTCAtPiB7CgkJCQkJbGFzdEluZGV4LmRvd25Ub0RvKDFMKSB7IDppIHwKCQkJCQkJYW5zd2VyLmFkZEFsbCEoc2VsZi5jb3B5RnJvbVRvKDFMLCBpKSkKCQkJCQl9CgkJCQl9LAoJCQkJNEwgLT4gewoJCQkJCTFMLnRvRG8obGFzdEluZGV4KSB7IDppIHwKCQkJCQkJYW5zd2VyLmFkZEFsbCEoc2VsZi5jb3B5RnJvbVRvKGksIGxhc3RJbmRleCkpCgkJCQkJfQoJCQkJfSwKCQkJCTVMIC0+IHsKCQkJCQkxTC50b0RvKGxhc3RJbmRleCkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGRBbGwhKHNlbGYuY29weUZyb21UbygxTCwgaSkpCgkJCQkJfTsKCQkJCQkobGFzdEluZGV4IC0gMUwpLnRvQnlEbygxTCwgLTFMKSB7IDppIHwKCQkJCQkJYW5zd2VyLmFkZEFsbCEoc2VsZi5jb3B5RnJvbVRvKDFMLCBpKSkKCQkJCQl9CgkJCQl9LAoJCQkJNkwgLT4gewoJCQkJCWxhc3RJbmRleC50b0J5RG8oMUwsIC0xTCkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGRBbGwhKHNlbGYuY29weUZyb21UbyhpLCBsYXN0SW5kZXgpKQoJCQkJCX07CgkJCQkJMkwudG9EbyhsYXN0SW5kZXgpIHsgOmkgfAoJCQkJCQlhbnN3ZXIuYWRkQWxsIShzZWxmLmNvcHlGcm9tVG8oaSwgbGFzdEluZGV4KSkKCQkJCQl9CgkJCQl9LAoJCQkJN0wgLT4gewoJCQkJCWxhc3RJbmRleC50b0J5RG8oMUwsIC0xTCkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGRBbGwhKHNlbGYuY29weUZyb21UbygxTCwgaSkpCgkJCQkJfTsKCQkJCQkyTC50b0RvKGxhc3RJbmRleCkgeyA6aSB8CgkJCQkJCWFuc3dlci5hZGRBbGwhKHNlbGYuY29weUZyb21UbygxTCwgaSkpCgkJCQkJfQoJCQkJfQoJCQldCgkJKTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self, _patternType) {
    /* Statements */
    let _answer = [];
    let _lastIndex = _size_1(_self);
    _caseOf_2(_patternType, [
      _hyphenMinusGreaterThanSign_2(
        1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _toDo_3(
            1n,
            _lastIndex,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        2n,
        sl.annotateFunction(function () {
          /* Statements */
          return _downToDo_3(
            _lastIndex,
            1n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(
                _answer,
                _copyFromTo_3(_self, _i, _lastIndex),
              );
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        3n,
        sl.annotateFunction(function () {
          /* Statements */
          return _downToDo_3(
            _lastIndex,
            1n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        4n,
        sl.annotateFunction(function () {
          /* Statements */
          return _toDo_3(
            1n,
            _lastIndex,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(
                _answer,
                _copyFromTo_3(_self, _i, _lastIndex),
              );
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        5n,
        sl.annotateFunction(function () {
          /* Statements */
          _toDo_3(
            1n,
            _lastIndex,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
          return _toByDo_4(
            _hyphenMinus_2(_lastIndex, 1n),
            1n,
            -1n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        6n,
        sl.annotateFunction(function () {
          /* Statements */
          _toByDo_4(
            _lastIndex,
            1n,
            -1n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(
                _answer,
                _copyFromTo_3(_self, _i, _lastIndex),
              );
            }, ["i"]),
          );
          return _toDo_3(
            2n,
            _lastIndex,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(
                _answer,
                _copyFromTo_3(_self, _i, _lastIndex),
              );
            }, ["i"]),
          );
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        7n,
        sl.annotateFunction(function () {
          /* Statements */
          _toByDo_4(
            _lastIndex,
            1n,
            -1n,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
          return _toDo_3(
            2n,
            _lastIndex,
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _addAllInPlace_2(_answer, _copyFromTo_3(_self, 1n, _i));
            }, ["i"]),
          );
        }, []),
      ),
    ]);
    return _answer;
  }, ["self", "patternType"]),
], [
  ["randomTable"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJbGV0IGEgPSAoc2l6ZSA9IHNlbGYuc2l6ZSkuaWYgewoJCQlzZWxmCgkJfSB7CgkJCXNlbGYucmVzYW1wbGUoc2l6ZSkKCQl9OwoJCWxldCBiID0gYS5pbnRlZ3JhdGUubm9ybWFsaXplUmFuZ2UoWzFMLCBzaXplXSk7CgkJMUwudG9Db2xsZWN0KHNpemUpIHsgOmluZGV4IHwKCQkJYi5pbmRleE9mSW5CZXR3ZWVuKGluZGV4KSAtIDFMIC8gc2l6ZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    let _a = _if_3(
      _equalsSign_2(_size, _size_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _resample_2(_self, _size);
      }, []),
    );
    let _b = _normalizeRange_2(_integrate_1(_a), [1n, _size]);
    return _toCollect_3(
      1n,
      _size,
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(_indexOfInBetween_2(_b, _index), 1n),
          _size,
        );
      }, ["index"]),
    );
  }, ["self", "size"]),
], [
  ["randomTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yYW5kb21UYWJsZShzZWxmLnNpemUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _randomTable_2(_self, _size_1(_self));
  }, ["self"]),
], [
  ["scramble"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaHVmZmxlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _shuffle_1(_self);
  }, ["self"]),
], [
  ["separate"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCWxldCBhbnN3ZXIgPSBbXTsKCQlsZXQgc2VnbWVudCA9IFtdOwoJCXNlbGYuYWRqYWNlbnRQYWlyc0RvIHsgOmEgOmIgfAoJCQlzZWdtZW50LmFkZCEoYSk7CgkJCWFGdW5jdGlvbihhLCBiKS5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoc2VnbWVudCk7CgkJCQlzZWdtZW50IDo9IFtdCgkJCX0KCQl9OwoJCXNlbGYuaXNOb3RFbXB0eS5pZlRydWUgewoJCQlzZWdtZW50LmFkZCEoc2VsZi5sYXN0KQoJCX07CgkJYW5zd2VyLmFkZCEoc2VnbWVudCk7CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    let _answer = [];
    let _segment = [];
    _adjacentPairsDo_2(
      _self,
      sl.annotateFunction(function (_a, _b) {
        /* Statements */
        _addInPlace_2(_segment, _a);
        return _ifTrue_2(
          _aFunction_2(_a, _b),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, _segment);
            return _segment = [];
          }, []),
        );
      }, ["a", "b"]),
    );
    _ifTrue_2(
      _isNotEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_segment, _last_1(_self));
      }, []),
    );
    _addInPlace_2(_answer, _segment);
    return _answer;
  }, ["self", "aFunction/2"]),
], [
  ["shift"],
  ["self", "count", "item"],
  "eyA6c2VsZiA6Y291bnQgOml0ZW0gfAoJCWxldCBmaWxsID0gTGlzdChjb3VudC5hYnMsIGl0ZW0pOwoJCWxldCByZW1haW4gPSBzZWxmLmRyb3AoY291bnQubmVnYXRlKTsKCQljb3VudC5pc05lZ2F0aXZlLmlmIHsKCQkJcmVtYWluICsrIGZpbGwKCQl9IHsKCQkJZmlsbCArKyByZW1haW4KCQl9Cgl9",
  sl.annotateFunction(function (_self, _count, _item) {
    /* Statements */
    let _fill = _List_2(_abs_1(_count), _item);
    let _remain = _drop_2(_self, _negate_1(_count));
    return _if_3(
      _isNegative_1(_count),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_remain, _fill);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_fill, _remain);
      }, []),
    );
  }, ["self", "count", "item"]),
], [
  ["similarity"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYuc2ltaWxhcml0eShvdGhlciwgaXNFcXVhbC8yKQoJfQ==",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _similarity_3(_self, _other, _isEqual_2);
  }, ["self", "other"]),
], [
  ["similarity"],
  ["self", "other", "equalityFunction/2"],
  "eyA6c2VsZiA6b3RoZXIgOmVxdWFsaXR5RnVuY3Rpb24vMiB8CgkJbGV0IG1heERpc3RhbmNlID0gc2VsZi5zaXplLm1heChvdGhlci5zaXplKTsKCQkobWF4RGlzdGFuY2UgPiAwKS5pZiB7CgkJCTEgLSAoc2VsZi5sZXZlbnNodGVpbkRpc3RhbmNlKG90aGVyLCBlcXVhbGl0eUZ1bmN0aW9uLzIpIC8gbWF4RGlzdGFuY2UpCgkJfSB7CgkJCTEKCQl9Cgl9",
  sl.annotateFunction(function (_self, _other, _equalityFunction_2) {
    sl.splArityCheck(
      _equalityFunction_2,
      2,
      "Function definition: _self, _other, _equalityFunction_2",
    ); /* Statements */
    let _maxDistance = _max_2(_size_1(_self), _size_1(_other));
    return _if_3(
      _greaterThanSign_2(_maxDistance, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _hyphenMinus_2(
          1n,
          _solidus_2(
            _levenshteinDistance_3(_self, _other, _equalityFunction_2),
            _maxDistance,
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
    );
  }, ["self", "other", "equalityFunction/2"]),
], [
  ["slide"],
  ["self", "windowSize", "stepSize"],
  "eyA6c2VsZiA6d2luZG93U2l6ZSA6c3RlcFNpemUgfAoJCXNlbGYucGFydGl0aW9uKHdpbmRvd1NpemUsIHN0ZXBTaXplKS5jYXRlbmF0ZQoJfQ==",
  sl.annotateFunction(function (_self, _windowSize, _stepSize) {
    /* Statements */
    return _catenate_1(_partition_3(_self, _windowSize, _stepSize));
  }, ["self", "windowSize", "stepSize"]),
], [
  ["stutter"],
  ["self", "repeatCount"],
  "eyA6c2VsZiA6cmVwZWF0Q291bnQgfAoJCXNlbGYucmVwbGljYXRlKHJlcGVhdENvdW50KQoJfQ==",
  sl.annotateFunction(function (_self, _repeatCount) {
    /* Statements */
    return _replicate_2(_self, _repeatCount);
  }, ["self", "repeatCount"]),
], [
  ["tableRand"],
  ["self", "r"],
  "eyA6c2VsZiA6ciB8CgkJc2VsZi5hdEJsZW5kKAoJCQlyLnJhbmRvbVJlYWwoCgkJCQlbMSwgc2VsZi5zaXplXSwKCQkJCVtdCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self, _r) {
    /* Statements */
    return _atBlend_2(_self, _randomReal_3(_r, [1n, _size_1(_self)], []));
  }, ["self", "r"]),
], [
  ["waveFill"],
  ["self", "aFunction/3", "start", "end"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzMgOnN0YXJ0IDplbmQgfAoJCShzZWxmLnNpemUgPiAwKS5pZlRydWUgewoJCQlsZXQgaW5kZXggPSAxOwoJCQlsZXQgcGFyYW1ldGVyID0gc3RhcnQ7CgkJCWxldCBzaXplID0gc2VsZi5zaXplOwoJCQlsZXQgc3RlcCA9IChlbmQgLSBzdGFydCkgLyBzaXplOwoJCQl7CgkJCQlpIDw9IHNpemUKCQkJfS53aGlsZVRydWUgewoJCQkJc2VsZltpbmRleF0gOj0gYUZ1bmN0aW9uKHBhcmFtZXRlciwgc2VsZltpbmRleF0sIGluZGV4KTsKCQkJCXBhcmFtZXRlciA6PSBwYXJhbWV0ZXIgKyBzdGVwOwoJCQkJaW5kZXggOj0gaW5kZXggKyAxCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _aFunction_3, _start, _end) {
    sl.splArityCheck(
      _aFunction_3,
      3,
      "Function definition: _self, _aFunction_3, _start, _end",
    ); /* Statements */
    return _ifTrue_2(
      _greaterThanSign_2(_size_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = 1n;
        let _parameter = _start;
        let _size = _size_1(_self);
        let _step = _solidus_2(_hyphenMinus_2(_end, _start), _size);
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _size);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _self,
              _index,
              _aFunction_3(_parameter, _at_2(_self, _index), _index),
            );
            _parameter = _plusSign_2(_parameter, _step);
            return _index = _plusSign_2(_index, 1n);
          }, []),
        );
      }, []),
    );
  }, ["self", "aFunction/3", "start", "end"]),
], [
  ["wavetableFormat"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNpemUgPSBzZWxmLnNpemUgKiAyOwoJCWxldCBhbnN3ZXIgPSBzZWxmLm5ld09mU2l6ZShzaXplKTsKCQlsZXQgaW5kZXggPSAxOwoJCTEudG9EbyhzZWxmLnNpemUpIHsgOmVhY2ggfAoJCQlsZXQgZTEgPSBzZWxmW2VhY2hdOwoJCQlsZXQgZTIgPSAoZWFjaCA9IHNlbGYuc2l6ZSkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCXNlbGZbZWFjaCArIDFdCgkJCX07CgkJCWFuc3dlcltpbmRleF0gOj0gMiAqIGUxIC0gZTI7CgkJCWFuc3dlcltpbmRleCArIDFdIDo9IGUyIC0gZTE7CgkJCWluZGV4IDo9IGluZGV4ICsgMgoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _size = _asterisk_2(_size_1(_self), 2n);
    let _answer = _newOfSize_2(_self, _size);
    let _index = 1n;
    _toDo_3(
      1n,
      _size_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _e1 = _at_2(_self, _each);
        let _e2 = _if_3(
          _equalsSign_2(_each, _size_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(_self, _plusSign_2(_each, 1n));
          }, []),
        );
        _putInPlace_3(
          _answer,
          _index,
          _hyphenMinus_2(_asterisk_2(2n, _e1), _e2),
        );
        _putInPlace_3(
          _answer,
          _plusSign_2(_index, 1n),
          _hyphenMinus_2(_e2, _e1),
        );
        return _index = _plusSign_2(_index, 2n);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
]]);
_declareMethodList_3(["Record"], "ScLang", [[
  ["kr"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KGtyLzEpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _kr_1);
  }, ["self"]),
], [
  ["multipleChannelExpand"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGtleXMgPSBzZWxmLmtleXM7CgkJbGV0IGxpc3RPZkxpc3RzID0gc2VsZi52YWx1ZXMuY29sbGVjdChuZXN0LzEpOwoJCWxldCBzaXplID0gbGlzdE9mTGlzdHMuY29sbGVjdChzaXplLzEpLm1heDsKCQlsZXQgcGxhY2VzID0gbGlzdE9mTGlzdHMubXVsdGlwbGVDaGFubmVsRXhwYW5kLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWVhY2gud2l0aEluZGV4Q29sbGVjdCB7IDppdGVtIDppbmRleCB8CgkJCQlrZXlzW2luZGV4XSAtPiBpdGVtCgkJCX0KCQl9OwoJCXBsYWNlcy5jb2xsZWN0KFJlY29yZC8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _keys = _keys_1(_self);
    let _listOfLists = _collect_2(_values_1(_self), _nest_1);
    let _size = _max_1(_collect_2(_listOfLists, _size_1));
    let _places = _collect_2(
      _multipleChannelExpand_1(_listOfLists),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _withIndexCollect_2(
          _each,
          sl.annotateFunction(function (_item, _index) {
            /* Statements */
            return _hyphenMinusGreaterThanSign_2(_at_2(_keys, _index), _item);
          }, ["item", "index"]),
        );
      }, ["each"]),
    );
    return _collect_2(_places, _Record_1);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ScLang", [[
  ["clump"],
  ["self", "groupSize"],
  "eyA6c2VsZiA6Z3JvdXBTaXplIHwKCQk8cHJpbWl0aXZlOgoJCXJldHVybiBzYy5jbHVtcCgKCQkJX3NlbGYsCgkJCXNsLnRvRmxvYXQoX2dyb3VwU2l6ZSkKCQkpOwoJCT4KCX0=",
  sl.annotateFunction(function (_self, _groupSize) {
    /* Primitive */
    return sc.clump(
      _self,
      sl.toFloat(_groupSize),
    );
  }, ["self", "groupSize"]),
]]);
_declareMethodList_3(["Function"], "ScLang", [[
  ["lessThanSignGreaterThanSign"],
  ["self/1", "aFunction/1"],
  "eyA6c2VsZi8xIDphRnVuY3Rpb24vMSB8CgkJeyA6eCB8CgkJCXNlbGYoYUZ1bmN0aW9uKHgpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self_1, _aFunction_1) {
    sl.splArityCheck(_self_1, 1, "Function definition: _self_1, _aFunction_1");
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self_1, _aFunction_1",
    ); /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _self_1(_aFunction_1(_x));
    }, ["x"]);
  }, ["self/1", "aFunction/1"]),
]]);
_declareMethodList_3(["String"], "ScLang", [[
  ["plusSignPlusSignQuestionMark"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCWFuT2JqZWN0LmlmTmlsIHsKCQkJc2VsZgoJCX0gewoJCQlzZWxmICsrIGFuT2JqZWN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _ifNil_3(
      _anObject,
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2(_self, _anObject);
      }, []),
    );
  }, ["self", "anObject"]),
], [
  ["plusSignSolidusPlusSign"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZiArKyAnLycgKysgYVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _plusSignPlusSign_2(_plusSignPlusSign_2(_self, "/"), _aString);
  }, ["self", "aString"]),
], [
  ["ascii"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hc2NpaUJ5dGVBcnJheS5MaXN0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _List_1(_asciiByteArray_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "ScLang", [[
  ["coin"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJc2VsZi5uZXh0UmFuZG9tRmxvYXQgPCBwCgl9",
  sl.annotateFunction(function (_self, _p) {
    /* Statements */
    return _lessThanSign_2(_nextRandomFloat_1(_self), _p);
  }, ["self", "p"]),
], [
  ["expRand"],
  ["self", "a", "b"],
  "eyA6c2VsZiA6YSA6YiB8CgkJbGV0IHUgPSBzZWxmLm5leHRSYW5kb21GbG9hdDsKCQlhICogKChiIC8gYSkubG9nICogdSkuZXhwCgl9",
  sl.annotateFunction(function (_self, _a, _b) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _asterisk_2(_a, _exp_1(_asterisk_2(_log_1(_solidus_2(_b, _a)), _u)));
  }, ["self", "a", "b"]),
]]);
