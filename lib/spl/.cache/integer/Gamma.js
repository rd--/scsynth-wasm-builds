_declareMethodList_3(["Float", "@ImplicitFloat"], "Gamma", [[
  ["beta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJYU51bWJlci5pc0NvbGxlY3Rpb24uaWYgewoJCQlhTnVtYmVyLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQlzZWxmLmJldGEoZWFjaCkKCQkJfQoJCX0gewoJCQlzZWxmLmxvZ0JldGEoYU51bWJlcikuZXhwCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _if_3(
      _isCollection_1(_aNumber),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _aNumber,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _beta_2(_self, _each);
          }, ["each"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _exp_1(_logBeta_2(_self, _aNumber));
      }, []),
    );
  }, ["self", "aNumber"]),
], [
  ["betaRegularized"],
  ["x", "a", "b"],
  "eyA6eCA6YSA6YiB8CgkJLyogaHR0cHM6Ly9jb2RlcGxlYS5jb20vaW5jb21wbGV0ZS1iZXRhLWZ1bmN0aW9uLWMgKi8KCQlsZXQgc3RvcCA9IDEuMEUtODsKCQlsZXQgdGlueSA9IDEuMEUtMzA7CgkJKHggPCAwIHwgeyB4ID4gMSB9KS5pZiB7CgkJCUluZmluaXR5CgkJfSB7CgkJCSh4ID4gKChhICsgMSkgLyAoYSArIGIgKyAyKSkpLmlmIHsKCQkJCTEgLSBiZXRhUmVndWxhcml6ZWQoMSAtIHgsIGIsIGEpCgkJCX0gewoJCQkJbGV0IGxiZXRhQWIgPSBsb2dHYW1tYShhKSArIGxvZ0dhbW1hKGIpIC0gbG9nR2FtbWEoYSArIGIpOwoJCQkJbGV0IGZyb250ID0gKCh4LmxvZyAqIGEpICsgKCgxIC0geCkubG9nICogYikgLSBsYmV0YUFiKS5leHAgLyBhOwoJCQkJbGV0IGYgPSAxOwoJCQkJbGV0IGMgPSAxOwoJCQkJbGV0IGQgPSAwOwoJCQkJbGV0IGNkID0gYyAqIGQ7CgkJCQlsZXQgaSA9IDA7CgkJCQlsZXQgY29udmVyZ2VkID0gZmFsc2U7CgkJCQl7CgkJCQkJbGV0IG0gPSBpIC8vIDI7CgkJCQkJbGV0IG51bWVyYXRvciA9IChpID0gMCkuaWYgewoJCQkJCQkxCgkJCQkJfSB7CgkJCQkJCShpICUgMiA9IDApLmlmIHsKCQkJCQkJCShtICogKGIgLSBtKSAqIHgpIC8gKChhICsgKDIgKiBtKSAtIDEpICogKGEgKyAoMiAqIG0pKSkKCQkJCQkJfSB7CgkJCQkJCQkoKGEgKyBtKSAqIChhICsgYiArIG0pICogeCkuLSAvICgoYSArICgyICogbSkpICogKGEgKyAoMiAqIG0pICsgMSkpCgkJCQkJCX0KCQkJCQl9OwoJCQkJCWQgOj0gMSArIChudW1lcmF0b3IgKiBkKTsKCQkJCQkoZC5hYnMgPCB0aW55KS5pZlRydWUgewoJCQkJCQlkIDo9IHRpbnkKCQkJCQl9OwoJCQkJCWQgOj0gMSAvIGQ7CgkJCQkJYyA6PSAxICsgKG51bWVyYXRvciAvIGMpOwoJCQkJCShjLmFicyA8IHRpbnkpLmlmVHJ1ZSB7CgkJCQkJCWMgOj0gdGlueQoJCQkJCX07CgkJCQkJY2QgOj0gYyAqIGQ7CgkJCQkJZiA6PSBmICogY2Q7CgkJCQkJY29udmVyZ2VkIDo9ICgxIC0gY2QpLmFicyA8IHN0b3A7CgkJCQkJaSA6PSBpICsgMQoJCQkJfS5kb1doaWxlVHJ1ZSB7CgkJCQkJaSA8PSAyMDAgJiB7CgkJCQkJCWNvbnZlcmdlZC5ub3QKCQkJCQl9CgkJCQl9OwoJCQkJY29udmVyZ2VkLmlmIHsKCQkJCQlmcm9udCAqIChmIC0gMSkKCQkJCX0gewoJCQkJCUluZmluaXR5CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_x, _a, _b) {
    /* Statements */
    let _stop = _times_2(1.0, _power_2(10.0, -8.0));
    let _tiny = _times_2(1.0, _power_2(10.0, -30.0));
    return _if_3(
      _verticalLine_2(
        _lessThanSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_x, 1n);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return Infinity;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(
            _x,
            _solidus_2(
              _plusSign_2(_a, 1n),
              _plusSign_2(_plusSign_2(_a, _b), 2n),
            ),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              1n,
              _betaRegularized_3(_hyphenMinus_2(1n, _x), _b, _a),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _lbetaAb = _hyphenMinus_2(
              _plusSign_2(_logGamma_1(_a), _logGamma_1(_b)),
              _logGamma_1(_plusSign_2(_a, _b)),
            );
            let _front = _solidus_2(
              _exp_1(
                _hyphenMinus_2(
                  _plusSign_2(
                    _asterisk_2(_log_1(_x), _a),
                    _asterisk_2(_log_1(_hyphenMinus_2(1n, _x)), _b),
                  ),
                  _lbetaAb,
                ),
              ),
              _a,
            );
            let _f = 1n;
            let _c = 1n;
            let _d = 0n;
            let _cd = _asterisk_2(_c, _d);
            let _i = 0n;
            let _converged = false;
            _doWhileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                let _m = _solidusSolidus_2(_i, 2n);
                let _numerator = _if_3(
                  _equalsSign_2(_i, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return 1n;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _if_3(
                      _equalsSign_2(_percentSign_2(_i, 2n), 0n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _solidus_2(
                          _asterisk_2(
                            _asterisk_2(_m, _hyphenMinus_2(_b, _m)),
                            _x,
                          ),
                          _asterisk_2(
                            _hyphenMinus_2(
                              _plusSign_2(_a, _asterisk_2(2n, _m)),
                              1n,
                            ),
                            _plusSign_2(_a, _asterisk_2(2n, _m)),
                          ),
                        );
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _solidus_2(
                          _hyphenMinus_1(
                            _asterisk_2(
                              _asterisk_2(
                                _plusSign_2(_a, _m),
                                _plusSign_2(_plusSign_2(_a, _b), _m),
                              ),
                              _x,
                            ),
                          ),
                          _asterisk_2(
                            _plusSign_2(_a, _asterisk_2(2n, _m)),
                            _plusSign_2(
                              _plusSign_2(_a, _asterisk_2(2n, _m)),
                              1n,
                            ),
                          ),
                        );
                      }, []),
                    );
                  }, []),
                );
                _d = _plusSign_2(1n, _asterisk_2(_numerator, _d));
                _ifTrue_2(
                  _lessThanSign_2(_abs_1(_d), _tiny),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _d = _tiny;
                  }, []),
                );
                _d = _solidus_2(1n, _d);
                _c = _plusSign_2(1n, _solidus_2(_numerator, _c));
                _ifTrue_2(
                  _lessThanSign_2(_abs_1(_c), _tiny),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _c = _tiny;
                  }, []),
                );
                _cd = _asterisk_2(_c, _d);
                _f = _asterisk_2(_f, _cd);
                _converged = _lessThanSign_2(
                  _abs_1(_hyphenMinus_2(1n, _cd)),
                  _stop,
                );
                return _i = _plusSign_2(_i, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSignEqualsSign_2(_i, 200n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _not_1(_converged);
                  }, []),
                );
              }, []),
            );
            return _if_3(
              _converged,
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(_front, _hyphenMinus_2(_f, 1n));
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return Infinity;
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "a", "b"]),
], [
  ["digamma"],
  ["z"],
  "eyA6eiB8CgkJLyogSm9zZSBCZXJuYXJkbywgQWxnb3JpdGhtIEFTIDEwMywgQXBwbGllZCBTdGF0aXN0aWNzIDI1LzMsIDE5NzYgKi8KCQkoeiA8PSAwLjAwMDAwMSkuaWYgewoJCQlsZXQgZXVsZXJNYXNjaGVyb25pID0gMC41NzcyMTU2NjQ5MDE1MzI4NjA2MDsKCQkJMC4wIC0gZXVsZXJNYXNjaGVyb25pIC0gKDEuMCAvIHopICsgKDEuNjQ0OTM0MDY2ODQ4MjI2NDM2NSAqIHopCgkJfSB7CgkJCWxldCBhbnN3ZXIgPSAwLjA7CgkJCXsgeiA8IDguNSB9LndoaWxlVHJ1ZSB7CgkJCQlhbnN3ZXIgOj0gYW5zd2VyIC0gKDEuMCAvIHopOwoJCQkJeiA6PSB6ICsgMS4wCgkJCX07CgkJCWxldCByID0gMS4wIC8gejsKCQkJYW5zd2VyIDo9IGFuc3dlciArIHoubG9nIC0gKDAuNSAqIHIpOwoJCQlyIDo9IHIgKiByOwoJCQlhbnN3ZXIgLSAociAqICgxLjAgLyAxMi4wIC0gKHIgKiAoMS4wIC8gMTIwLjAgLSAociAqICgxLjAgLyAyNTIuMCAtIChyICogKDEuMCAvIDI0MC4wIC0gKHIgKiAoMS4wIC8gMTMyLjApKSkpKSkpKSkpCgkJfQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_z, 0.000001),
      sl.annotateFunction(function () {
        /* Statements */
        let _eulerMascheroni = 0.57721566490153286060;
        return _plusSign_2(
          _hyphenMinus_2(
            _hyphenMinus_2(0.0, _eulerMascheroni),
            _solidus_2(1.0, _z),
          ),
          _asterisk_2(1.6449340668482264365, _z),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = 0.0;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_z, 8.5);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _answer = _hyphenMinus_2(_answer, _solidus_2(1.0, _z));
            return _z = _plusSign_2(_z, 1.0);
          }, []),
        );
        let _r = _solidus_2(1.0, _z);
        _answer = _hyphenMinus_2(
          _plusSign_2(_answer, _log_1(_z)),
          _asterisk_2(0.5, _r),
        );
        _r = _asterisk_2(_r, _r);
        return _hyphenMinus_2(
          _answer,
          _asterisk_2(
            _r,
            _hyphenMinus_2(
              _solidus_2(1.0, 12.0),
              _asterisk_2(
                _r,
                _hyphenMinus_2(
                  _solidus_2(1.0, 120.0),
                  _asterisk_2(
                    _r,
                    _hyphenMinus_2(
                      _solidus_2(1.0, 252.0),
                      _asterisk_2(
                        _r,
                        _hyphenMinus_2(
                          _solidus_2(1.0, 240.0),
                          _asterisk_2(_r, _solidus_2(1.0, 132.0)),
                        ),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
        );
      }, []),
    );
  }, ["z"]),
], [
  ["gamma"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPCAwLjApLmlmIHsKCQkJMS4wLnBpIC8gKHNlbGYucGkuc2luICogKDEuMCAtIHNlbGYpLmdhbW1hKQoJCX0gewoJCQkvKnNlbGYuZ2FtbWFMYW5jem9zRm9ybXVsYVByaW1pdGl2ZSovCgkJCShzZWxmICsgMS4wKS5nYW1tYUxhbmN6b3NGb3JtdWxhIC8gc2VsZgoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _pi_1(1.0),
          _asterisk_2(
            _sin_1(_pi_1(_self)),
            _gamma_1(_hyphenMinus_2(1.0, _self)),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _gammaLanczosFormula_1(_plusSign_2(_self, 1.0)),
          _self,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["gammaLanczosFormula"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGxlYWRpbmdGYWN0b3IgPSBzZWxmLmdhbW1hTGFuY3pvc0Zvcm11bGFMZWFkaW5nRmFjdG9yOwoJCWxldCBzZXJpZXMgPSBzZWxmLmdhbW1hTGFuY3pvc0Zvcm11bGFTZXJpZXM7CgkJKGxlYWRpbmdGYWN0b3IuZXhwICogc2VyaWVzKSAqIDIuMC5waS5zcXJ0IC8gc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _leadingFactor = _gammaLanczosFormulaLeadingFactor_1(_self);
    let _series = _gammaLanczosFormulaSeries_1(_self);
    return _solidus_2(
      _asterisk_2(
        _asterisk_2(_exp_1(_leadingFactor), _series),
        _sqrt_1(_pi_1(2.0)),
      ),
      _self,
    );
  }, ["self"]),
], [
  ["gammaLanczosFormulaLeadingFactor"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHogPSBzZWxmICsgNS41OwoJCXoubG9nICogKHNlbGYgKyAwLjUpIC0gegoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _z = _plusSign_2(_self, 5.5);
    return _hyphenMinus_2(_asterisk_2(_log_1(_z), _plusSign_2(_self, 0.5)), _z);
  }, ["self"]),
], [
  ["gammaLanczosFormulaPrimitive"],
  ["self"],
  "eyA6c2VsZiB8CgkJPHByaW1pdGl2ZToKCQljb25zdCBnID0gNzsKCQljb25zdCBwID0gWwoJCQkwLjk5OTk5OTk5OTk5OTgwOTkzLAoJCQk2NzYuNTIwMzY4MTIxODg1MSwKCQkJLTEyNTkuMTM5MjE2NzIyNDAyOCwKCQkJNzcxLjMyMzQyODc3NzY1MzEzLAoJCQktMTc2LjYxNTAyOTE2MjE0MDU5LAoJCQkxMi41MDczNDMyNzg2ODY5MDUsCgkJCS0wLjEzODU3MTA5NTI2NTcyMDEyLAoJCQk5Ljk4NDM2OTU3ODAxOTU3MTZlLTYsCgkJCTEuNTA1NjMyNzM1MTQ5MzExNmUtNwoJCV07CgkJY29uc3QgZ19sbiA9IDYwNy8xMjg7CgkJY29uc3QgcF9sbiA9IFsKCQkJMC45OTk5OTk5OTk5OTk5OTcwOTE4MiwKCQkJNTcuMTU2MjM1NjY1ODYyOTIzNTE3LAoJCQktNTkuNTk3OTYwMzU1NDc1NDkxMjQ4LAoJCQkxNC4xMzYwOTc5NzQ3NDE3NDcxNzQsCgkJCS0wLjQ5MTkxMzgxNjA5NzYyMDE5OTc4LAoJCQkwLjMzOTk0NjQ5OTg0ODExODg4Njk5ZS00LAoJCQkwLjQ2NTIzNjI4OTI3MDQ4NTc1NjY1ZS00LAoJCQktMC45ODM3NDQ3NTMwNDg3OTU2NDY3N2UtNCwKCQkJMC4xNTgwODg3MDMyMjQ5MTI0ODg4NGUtMywKCQkJLTAuMjEwMjY0NDQxNzI0MTA0ODgzMTllLTMsCgkJCTAuMjE3NDM5NjE4MTE1MjEyNjQzMjBlLTMsCgkJCS0wLjE2NDMxODEwNjUzNjc2Mzg5MDIyZS0zLAoJCQkwLjg0NDE4MjIzOTgzODUyNzQzMjkzZS00LAoJCQktMC4yNjE5MDgzODQwMTU4MTQwODY3MGUtNCwKCQkJMC4zNjg5OTE4MjY1OTUzMTYyMjcwNGUtNQoJCV07CgkJZnVuY3Rpb24gbG5nYW1tYSh6KSB7CgkJCWlmKHogPCAwKSByZXR1cm4gTnVtYmVyKCcwLzAnKTsKCQkJbGV0IHggPSBwX2xuWzBdOwoJCQlmb3IobGV0IGkgPSBwX2xuLmxlbmd0aCAtIDE7IGkgPiAwOyAtLWkpIHggKz0gcF9sbltpXSAvICh6ICsgaSk7CgkJCWNvbnN0IHQgPSB6ICsgZ19sbiArIDAuNTsKCQkJcmV0dXJuIDAuNSpNYXRoLmxvZygyKk1hdGguUEkpKyh6Ky41KSpNYXRoLmxvZyh0KS10K01hdGgubG9nKHgpLU1hdGgubG9nKHopOwoJCX0KCQlmdW5jdGlvbiBnYW1tYSAoeikgewoJCQlpZiAoeiA8IDAuNSkgewoJCQkJcmV0dXJuIE1hdGguUEkgLyAoTWF0aC5zaW4oTWF0aC5QSSAqIHopICogZ2FtbWEoMSAtIHopKTsKCQkJfQoJCQllbHNlIGlmKHogPiAxMDApIHJldHVybiBNYXRoLmV4cChsbmdhbW1hKHopKTsKCQkJZWxzZSB7CgkJCQl6IC09IDE7CgkJCQlsZXQgeCA9IHBbMF07CgkJCQlmb3IgKGxldCBpID0gMTsgaSA8IGcgKyAyOyBpKyspIHsKCQkJCQl4ICs9IHBbaV0gLyAoeiArIGkpOwoJCQkJfQoJCQkJY29uc3QgdCA9IHogKyBnICsgMC41OwoJCQkJcmV0dXJuIE1hdGguc3FydCgyICogTWF0aC5QSSkKCQkJCSogTWF0aC5wb3codCwgeiArIDAuNSkKCQkJCSogTWF0aC5leHAoLXQpCgkJCQkqIHgKCQkJCTsKCQkJfQoJCX07CgkJcmV0dXJuIGdhbW1hKF9zZWxmKTsKCQk+Cgl9",
  sl.annotateFunction(function (_self) {
    /* Primitive */
    const g = 7;
    const p = [
      0.99999999999980993,
      676.5203681218851,
      -1259.1392167224028,
      771.32342877765313,
      -176.61502916214059,
      12.507343278686905,
      -0.13857109526572012,
      9.9843695780195716e-6,
      1.5056327351493116e-7,
    ];
    const g_ln = 607 / 128;
    const p_ln = [
      0.99999999999999709182,
      57.156235665862923517,
      -59.597960355475491248,
      14.136097974741747174,
      -0.49191381609762019978,
      0.33994649984811888699e-4,
      0.46523628927048575665e-4,
      -0.98374475304879564677e-4,
      0.15808870322491248884e-3,
      -0.21026444172410488319e-3,
      0.21743961811521264320e-3,
      -0.16431810653676389022e-3,
      0.84418223983852743293e-4,
      -0.26190838401581408670e-4,
      0.36899182659531622704e-5,
    ];
    function lngamma(z) {
      if (z < 0) return Number("0/0");
      let x = p_ln[0];
      for (let i = p_ln.length - 1; i > 0; --i) x += p_ln[i] / (z + i);
      const t = z + g_ln + 0.5;
      return 0.5 * Math.log(2 * Math.PI) + (z + .5) * Math.log(t) - t +
        Math.log(x) - Math.log(z);
    }
    function gamma(z) {
      if (z < 0.5) {
        return Math.PI / (Math.sin(Math.PI * z) * gamma(1 - z));
      } else if (z > 100) return Math.exp(lngamma(z));
      else {
        z -= 1;
        let x = p[0];
        for (let i = 1; i < g + 2; i++) {
          x += p[i] / (z + i);
        }
        const t = z + g + 0.5;
        return Math.sqrt(2 * Math.PI) *
          Math.pow(t, z + 0.5) *
          Math.exp(-t) *
          x;
      }
    }
    return gamma(_self);
  }, ["self"]),
], [
  ["gammaLanczosFormulaSeries"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHRlcm0gPSBzZWxmOwoJCWxldCBjb2VmZmljaWVudHMgPSBbCgkJCTc2LjE4MDA5MTcyOTQ3MTQ2LAoJCQktODYuNTA1MzIwMzI5NDE2NzcsCgkJCTI0LjAxNDA5ODI0MDgzMDkxLAoJCQktMS4yMzE3Mzk1NzI0NTAxNTUsCgkJCTAuMDAxMjA4NjUwOTczODY2MTc5LAoJCQktMC4wMDAwMDUzOTUyMzkzODQ5NTMKCQldOwoJCWNvZWZmaWNpZW50cy5pbmplY3RJbnRvKDEuMDAwMDAwMDAwMTkwMDE1KSB7IDpzdW0gOmVhY2ggfAoJCQl0ZXJtIDo9IHRlcm0gKyAxOwoJCQllYWNoIC8gdGVybSArIHN1bQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _term = _self;
    let _coefficients = [
      76.18009172947146,
      -86.50532032941677,
      24.01409824083091,
      -1.231739572450155,
      0.001208650973866179,
      -0.000005395239384953,
    ];
    return _injectInto_3(
      _coefficients,
      1.000000000190015,
      sl.annotateFunction(function (_sum, _each) {
        /* Statements */
        _term = _plusSign_2(_term, 1n);
        return _plusSign_2(_solidus_2(_each, _term), _sum);
      }, ["sum", "each"]),
    );
  }, ["self"]),
], [
  ["gammaRegularized"],
  ["a", "z"],
  "eyA6YSA6eiB8CgkJMS4wIC0gaW5jb21wbGV0ZUdhbW1hKHosIGEpLmxhc3QKCX0=",
  sl.annotateFunction(function (_a, _z) {
    /* Statements */
    return _hyphenMinus_2(1.0, _last_1(_incompleteGamma_2(_z, _a)));
  }, ["a", "z"]),
], [
  ["gammaRegularized"],
  ["a", "b", "z"],
  "eyA6YSA6YiA6eiB8CgkJKGIgPSAwLjApLmlmIHsKCQkJaW5jb21wbGV0ZUdhbW1hKHosIGEpLmxhc3QKCQl9IHsKCQkJJ2dhbW1hUmVndWxhcml6ZWQ6IGIgbm9uLXplcm8nLmVycm9yCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _b, _z) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_b, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _last_1(_incompleteGamma_2(_z, _a));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("gammaRegularized: b non-zero");
      }, []),
    );
  }, ["a", "b", "z"]),
], [
  ["hadjicostassFormula"],
  ["s"],
  "eyA6cyB8CgkJZ2FtbWEocyArIDIpICogKHpldGEocyArIDIpIC0gKDEgLyAocyArIDEpKSkKCX0=",
  sl.annotateFunction(function (_s) {
    /* Statements */
    return _asterisk_2(
      _gamma_1(_plusSign_2(_s, 2n)),
      _hyphenMinus_2(
        _zeta_1(_plusSign_2(_s, 2n)),
        _solidus_2(1n, _plusSign_2(_s, 1n)),
      ),
    );
  }, ["s"]),
], [
  ["incompleteGamma"],
  ["x", "a"],
  "eyA6eCA6YSB8CgkJKGEgPCAwLjApLmlmIHsKCQkJJ2luY29tcGxldGVHYW1tYTogYSBtdXN0IGJlIHJlYWwgYW5kIG5vbm5lZ2F0aXZlJy5lcnJvcgoJCX0gewoJCQkoCgkJCQl4ID0gMC4wICYgewoJCQkJCWEgPSAwLjAKCQkJCX0KCQkJKS5pZiB7CgkJCQlbMC4wLCBJbmZpbml0eSwgMC4wXQoJCQl9IHsKCQkJCSh4ID0gMC4wKS5pZiB7CgkJCQkJWzAuMCwgYS5nYW1tYSwgMC4wXQoJCQkJfSB7CgkJCQkJbGV0IHhhbSA9ICh4ID4gMC4wKS5pZiB7CgkJCQkJCXguLSArIChhICogeC5sb2cpCgkJCQkJfSB7CgkJCQkJCSdpbmNvbXBsZXRlR2FtbWE6IG5lZ2F0aXZlIGEnLmVycm9yCgkJCQkJfTsKCQkJCQkoCgkJCQkJCXhhbS5hYnMgPiA3MDAuMCB8IHsKCQkJCQkJCWEuYWJzID4gMTcwLjAKCQkJCQkJfQoJCQkJCSkuaWYgewoJCQkJCQknaW5jb21wbGV0ZUdhbW1hOiB4IG9yIGEgdG9vIGxhcmdlJy5lcnJvcgoJCQkJCX0gewoJCQkJCQlsZXQgZ2luID0gMC4wOwoJCQkJCQlsZXQgZ2ltID0gMC4wOwoJCQkJCQlsZXQgZ2lwID0gMC4wOwoJCQkJCQlsZXQgZ2EgPSBhLmdhbW1hOwoJCQkJCQkoeCA9IDAuMCkuaWYgewoJCQkJCQkJZ2ltIDo9IGdhCgkJCQkJCX0gewoJCQkJCQkJKHggPD0gKDEuMCArIGEpKS5pZiB7CgkJCQkJCQkJbGV0IHMgPSAxLjAgLyBhOwoJCQkJCQkJCWxldCByID0gczsKCQkJCQkJCQlsZXQgayA9IDEuMDsKCQkJCQkJCQl7CgkJCQkJCQkJCXIgOj0gciAqIHggLyAoYSArIGspOwoJCQkJCQkJCQlzIDo9IHMgKyByOwoJCQkJCQkJCQlrIDo9IGsgKyAxLjAKCQkJCQkJCQl9LmRvV2hpbGVUcnVlIHsKCQkJCQkJCQkJayA8PSA2MC4wICYgewoJCQkJCQkJCQkJbGV0IGVwc2lsb24gPSAxLjBFLTE1OwoJCQkJCQkJCQkJKHIgLyBzKS5hYnMgPiBlcHNpbG9uCgkJCQkJCQkJCX0KCQkJCQkJCQl9OwoJCQkJCQkJCWdpbiA6PSB4YW0uZXhwICogczsKCQkJCQkJCQlnaXAgOj0gZ2luIC8gZ2E7CgkJCQkJCQkJZ2ltIDo9IGdhIC0gZ2luCgkJCQkJCQl9IHsKCQkJCQkJCQlsZXQgdDAgPSAwLjA7CgkJCQkJCQkJNjAuMC5kb3duVG9EbygxLjApIHsgOmsgfAoJCQkJCQkJCQl0MCA6PSAoayAtIGEpIC8gKDEuMCArIChrIC8gKHggKyB0MCkpKQoJCQkJCQkJCX07CgkJCQkJCQkJZ2ltIDo9IHhhbS5leHAgLyAoeCArIHQwKTsKCQkJCQkJCQlnaW4gOj0gZ2EgLSBnaW07CgkJCQkJCQkJZ2lwIDo9IDEuMCAtIChnaW0gLyBnYSkKCQkJCQkJCX07CgkJCQkJCQlbZ2luLCBnaW0sIGdpcF0KCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_x, _a) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_a, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_1("incompleteGamma: a must be real and nonnegative");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _ampersand_2(
            _equalsSign_2(_x, 0.0),
            sl.annotateFunction(function () {
              /* Statements */
              return _equalsSign_2(_a, 0.0);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return [0.0, Infinity, 0.0];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _equalsSign_2(_x, 0.0),
              sl.annotateFunction(function () {
                /* Statements */
                return [0.0, _gamma_1(_a), 0.0];
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _xam = _if_3(
                  _greaterThanSign_2(_x, 0.0),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(
                      _hyphenMinus_1(_x),
                      _asterisk_2(_a, _log_1(_x)),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_1("incompleteGamma: negative a");
                  }, []),
                );
                return _if_3(
                  _verticalLine_2(
                    _greaterThanSign_2(_abs_1(_xam), 700.0),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _greaterThanSign_2(_abs_1(_a), 170.0);
                    }, []),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _error_1("incompleteGamma: x or a too large");
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _gin = 0.0;
                    let _gim = 0.0;
                    let _gip = 0.0;
                    let _ga = _gamma_1(_a);
                    return _if_3(
                      _equalsSign_2(_x, 0.0),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _gim = _ga;
                      }, []),
                      sl.annotateFunction(function () {
                        /* Statements */
                        _if_3(
                          _lessThanSignEqualsSign_2(_x, _plusSign_2(1.0, _a)),
                          sl.annotateFunction(function () {
                            /* Statements */
                            let _s = _solidus_2(1.0, _a);
                            let _r = _s;
                            let _k = 1.0;
                            _doWhileTrue_2(
                              sl.annotateFunction(function () {
                                /* Statements */
                                _r = _solidus_2(
                                  _asterisk_2(_r, _x),
                                  _plusSign_2(_a, _k),
                                );
                                _s = _plusSign_2(_s, _r);
                                return _k = _plusSign_2(_k, 1.0);
                              }, []),
                              sl.annotateFunction(function () {
                                /* Statements */
                                return _ampersand_2(
                                  _lessThanSignEqualsSign_2(_k, 60.0),
                                  sl.annotateFunction(function () {
                                    /* Statements */
                                    let _epsilon = _times_2(
                                      1.0,
                                      _power_2(10.0, -15.0),
                                    );
                                    return _greaterThanSign_2(
                                      _abs_1(_solidus_2(_r, _s)),
                                      _epsilon,
                                    );
                                  }, []),
                                );
                              }, []),
                            );
                            _gin = _asterisk_2(_exp_1(_xam), _s);
                            _gip = _solidus_2(_gin, _ga);
                            return _gim = _hyphenMinus_2(_ga, _gin);
                          }, []),
                          sl.annotateFunction(function () {
                            /* Statements */
                            let _t0 = 0.0;
                            _downToDo_3(
                              60.0,
                              1.0,
                              sl.annotateFunction(function (_k) {
                                /* Statements */
                                return _t0 = _solidus_2(
                                  _hyphenMinus_2(_k, _a),
                                  _plusSign_2(
                                    1.0,
                                    _solidus_2(_k, _plusSign_2(_x, _t0)),
                                  ),
                                );
                              }, ["k"]),
                            );
                            _gim = _solidus_2(
                              _exp_1(_xam),
                              _plusSign_2(_x, _t0),
                            );
                            _gin = _hyphenMinus_2(_ga, _gim);
                            return _gip = _hyphenMinus_2(
                              1.0,
                              _solidus_2(_gim, _ga),
                            );
                          }, []),
                        );
                        return [_gin, _gim, _gip];
                      }, []),
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "a"]),
], [
  ["lanczosApproximation"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGcgPSA3LjA7CgkJbGV0IHAgPSBbCgkJCTAuOTk5OTk5OTk5OTk5ODA5OTMsCgkJCTY3Ni41MjAzNjgxMjE4ODUxLAoJCQktMTI1OS4xMzkyMTY3MjI0MDI4LAoJCQk3NzEuMzIzNDI4Nzc3NjUzMTMsCgkJCS0xNzYuNjE1MDI5MTYyMTQwNTksCgkJCTEyLjUwNzM0MzI3ODY4NjkwNSwKCQkJLTAuMTM4NTcxMDk1MjY1NzIwMTIsCgkJCTkuOTg0MzY5NTc4MDE5NTcxNkUtNiwKCQkJMS41MDU2MzI3MzUxNDkzMTE2RS03CgkJXTsKCQlsZXQgZXBzaWxvbiA9IDEuMEUtNzsKCQlsZXQgeiA9IENvbXBsZXgoc2VsZiwgMC4wKTsKCQkoei5yZWFsIDwgMC41KS5pZiB7CgkJCSgxLjAucGkgLyAoc2luKDEuMC5waSAqIHopICogZ2FtbWEoMS4wIC0geikpKS5jaG9wKGVwc2lsb24pCgkJfSB7CgkJCWxldCB4ID0gcFsxXTsKCQkJeiA6PSB6IC0gMS4wOwoJCQkyLnRvRG8ocC5zaXplKSB7IDppIHwKCQkJCXggOj0geCArIChwW2ldIC8gKHogKyBpIC0gMS4wKSkKCQkJfTsKCQkJbGV0IHQgPSB6ICsgZyArIDAuNTsKCQkJKDIuMC5waS5zcXJ0ICogKHQgXiAoeiArIDAuNSkpICogZXhwKDAuMCAtIHQpICogeCkuY2hvcChlcHNpbG9uKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _g = 7.0;
    let _p = [
      0.99999999999980993,
      676.5203681218851,
      -1259.1392167224028,
      771.32342877765313,
      -176.61502916214059,
      12.507343278686905,
      -0.13857109526572012,
      _times_2(9.9843695780195716, _power_2(10.0, -6.0)),
      _times_2(1.5056327351493116, _power_2(10.0, -7.0)),
    ];
    let _epsilon = _times_2(1.0, _power_2(10.0, -7.0));
    let _z = _Complex_2(_self, 0.0);
    return _if_3(
      _lessThanSign_2(_real_1(_z), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _chop_2(
          _solidus_2(
            _pi_1(1.0),
            _asterisk_2(
              _sin_1(_asterisk_2(_pi_1(1.0), _z)),
              _gamma_1(_hyphenMinus_2(1.0, _z)),
            ),
          ),
          _epsilon,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _x = _at_2(_p, 1n);
        _z = _hyphenMinus_2(_z, 1.0);
        _toDo_3(
          2n,
          _size_1(_p),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _x = _plusSign_2(
              _x,
              _solidus_2(
                _at_2(_p, _i),
                _hyphenMinus_2(_plusSign_2(_z, _i), 1.0),
              ),
            );
          }, ["i"]),
        );
        let _t = _plusSign_2(_plusSign_2(_z, _g), 0.5);
        return _chop_2(
          _asterisk_2(
            _asterisk_2(
              _asterisk_2(
                _sqrt_1(_pi_1(2.0)),
                _circumflexAccent_2(_t, _plusSign_2(_z, 0.5)),
              ),
              _exp_1(_hyphenMinus_2(0.0, _t)),
            ),
            _x,
          ),
          _epsilon,
        );
      }, []),
    );
  }, ["self"]),
], [
  ["logBeta"],
  ["self", "aNumber"],
  "eyA6c2VsZiA6YU51bWJlciB8CgkJc2VsZi5sb2dHYW1tYSArIGFOdW1iZXIubG9nR2FtbWEgLSAoc2VsZiArIGFOdW1iZXIpLmxvZ0dhbW1hCgl9",
  sl.annotateFunction(function (_self, _aNumber) {
    /* Statements */
    return _hyphenMinus_2(
      _plusSign_2(_logGamma_1(_self), _logGamma_1(_aNumber)),
      _logGamma_1(_plusSign_2(_self, _aNumber)),
    );
  }, ["self", "aNumber"]),
], [
  ["logGamma"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgPiAxKS5pZiB7CgkJCXNlbGYubG9nR2FtbWFMYW5jem9zRm9ybXVsYQoJCX0gewoJCQkoc2VsZiA+IDApLmlmIHsKCQkJCShzZWxmICsgMSkubG9nR2FtbWFMYW5jem9zRm9ybXVsYSAtIHNlbGYubG9nCgkJCX0gewoJCQkJJ0BOdW1iZXI+PmxvZ0dhbW1hOiBub24tcG9zaXRpdmUnLmVycm9yCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _logGammaLanczosFormula_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_self, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _logGammaLanczosFormula_1(_plusSign_2(_self, 1n)),
              _log_1(_self),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_1("@Number>>logGamma: non-positive");
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["logGammaLanczosFormula"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHNxcnRUd29QaSA9IDIucGkuc3FydDsKCQlsZXQgbGVhZGluZ0ZhY3RvciA9IHNlbGYuZ2FtbWFMYW5jem9zRm9ybXVsYUxlYWRpbmdGYWN0b3I7CgkJbGV0IHNlcmllcyA9IHNlbGYuZ2FtbWFMYW5jem9zRm9ybXVsYVNlcmllczsKCQlsZWFkaW5nRmFjdG9yICsgKHNlcmllcyAqIHNxcnRUd29QaSAvIHNlbGYpLmxvZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _sqrtTwoPi = _sqrt_1(_pi_1(2n));
    let _leadingFactor = _gammaLanczosFormulaLeadingFactor_1(_self);
    let _series = _gammaLanczosFormulaSeries_1(_self);
    return _plusSign_2(
      _leadingFactor,
      _log_1(_solidus_2(_asterisk_2(_series, _sqrtTwoPi), _self)),
    );
  }, ["self"]),
], [
  ["lowerIncompleteGamma"],
  ["x", "s"],
  "eyA6eCA6cyB8CgkJaW5jb21wbGV0ZUdhbW1hKHgsIHMpLmxhc3QKCX0=",
  sl.annotateFunction(function (_x, _s) {
    /* Statements */
    return _last_1(_incompleteGamma_2(_x, _s));
  }, ["x", "s"]),
], [
  ["lowerIncompleteGamma"],
  ["x", "s", "regularize"],
  "eyA6eCA6cyA6cmVndWxhcml6ZSB8CgkJKHggPSAwKS5pZiB7CgkJCTAKCQl9IHsKCQkJKHggPCAwIHwgeyBzIDw9IDAgfSkuaWYgewoJCQkJTmFOCgkJCX0gewoJCQkJKHggPiAxLjEgJiB7IHggPiBzIH0pLmlmIHsKCQkJCQlyZWd1bGFyaXplLmlmIHsKCQkJCQkJMSAtIHVwcGVySW5jb21wbGV0ZUdhbW1hKHgsIHMsIHJlZ3VsYXJpemUpCgkJCQkJfSB7CgkJCQkJCWdhbW1hKHMpIC0gdXBwZXJJbmNvbXBsZXRlR2FtbWEoeCwgcywgcmVndWxhcml6ZSkKCQkJCQl9CgkJCQl9IHsKCQkJCQlsZXQgciA9IHM7CgkJCQkJbGV0IGMgPSAxOwoJCQkJCWxldCBwd3MgPSAxOwoJCQkJCWxldCBmdCA9IHJlZ3VsYXJpemUuaWYgewoJCQkJCQkocyAqIHgubG9nKSAtIHggLSBsb2dHYW1tYShzKQoJCQkJCX0gewoJCQkJCQkocyAqIHgubG9nKSAtIHgKCQkJCQl9OwoJCQkJCWZ0IDo9IGZ0LmV4cDsKCQkJCQl7CgkJCQkJCXIgOj0gciArIDE7CgkJCQkJCWMgOj0gYyAqICh4IC8gcik7CgkJCQkJCXB3cyA6PSBwd3MgKyBjCgkJCQkJfS5kb1doaWxlVHJ1ZSB7CgkJCQkJCWxldCBlcHNpbG9uID0gMS4wRS0xMjsKCQkJCQkJKGMgLyBwd3MpID4gZXBzaWxvbgoJCQkJCX07CgkJCQkJcHdzICogZnQgLyBzCgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_x, _s, _regularize) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_x, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _verticalLine_2(
            _lessThanSign_2(_x, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_s, 0n);
            }, []),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return NaN;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _greaterThanSign_2(_x, 1.1),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSign_2(_x, _s);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _regularize,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      1n,
                      _upperIncompleteGamma_3(_x, _s, _regularize),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      _gamma_1(_s),
                      _upperIncompleteGamma_3(_x, _s, _regularize),
                    );
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                let _r = _s;
                let _c = 1n;
                let _pws = 1n;
                let _ft = _if_3(
                  _regularize,
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(
                      _hyphenMinus_2(_asterisk_2(_s, _log_1(_x)), _x),
                      _logGamma_1(_s),
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_asterisk_2(_s, _log_1(_x)), _x);
                  }, []),
                );
                _ft = _exp_1(_ft);
                _doWhileTrue_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    _r = _plusSign_2(_r, 1n);
                    _c = _asterisk_2(_c, _solidus_2(_x, _r));
                    return _pws = _plusSign_2(_pws, _c);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    let _epsilon = _times_2(1.0, _power_2(10.0, -12.0));
                    return _greaterThanSign_2(_solidus_2(_c, _pws), _epsilon);
                  }, []),
                );
                return _solidus_2(_asterisk_2(_pws, _ft), _s);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "s", "regularize"]),
], [
  ["upperIncompleteGamma"],
  ["x", "s"],
  "eyA6eCA6cyB8CgkJMSAtIGluY29tcGxldGVHYW1tYSh4LCBzKS5sYXN0Cgl9",
  sl.annotateFunction(function (_x, _s) {
    /* Statements */
    return _hyphenMinus_2(1n, _last_1(_incompleteGamma_2(_x, _s)));
  }, ["x", "s"]),
], [
  ["upperIncompleteGamma"],
  ["x", "s", "regularize"],
  "eyA6eCA6cyA6cmVndWxhcml6ZSB8CgkJKAoJCQl4IDw9IDEuMSB8IHsKCQkJCXggPD0gcwoJCQl9CgkJKS5pZiB7CgkJCXJlZ3VsYXJpemUuaWYgewoJCQkJMS4wIC0gbG93ZXJJbmNvbXBsZXRlR2FtbWEoeCwgcywgcmVndWxhcml6ZSkKCQkJfSB7CgkJCQlnYW1tYShzKSAtIGxvd2VySW5jb21wbGV0ZUdhbW1hKHgsIHMsIHJlZ3VsYXJpemUpCgkJCX0KCQl9IHsKCQkJbGV0IGYgPSAxLjAgKyB4IC0gczsKCQkJbGV0IGMgPSBmOwoJCQlsZXQgZCA9IDAuMDsKCQkJbGV0IGkgPSAxLjA7CgkJCWxldCBjaGcgPSBuaWw7CgkJCXsKCQkJCWxldCBhID0gaSAqIChzIC0gaSk7CgkJCQlsZXQgYiA9IChpIDw8IDEuMCkgKyAxLjAgKyB4IC0gczsKCQkJCWQgOj0gYiArIChhICogZCk7CgkJCQljIDo9IGIgKyAoYSAvIGMpOwoJCQkJZCA6PSAxLjAgLyBkOwoJCQkJY2hnIDo9IGMgKiBkOwoJCQkJZiA6PSBmICogY2hnOwoJCQkJaSA6PSBpICsgMS4wCgkJCX0uZG9XaGlsZVRydWUgewoJCQkJaSA8IDEwMDAwLjAgJiB7CgkJCQkJbGV0IGVwc2lsb24gPSAxLjBFLTEyOwoJCQkJCShjaGcgLSAxLjApID4gZXBzaWxvbgoJCQkJfQoJCQl9OwoJCQlyZWd1bGFyaXplLmlmIHsKCQkJCSgocyAqIHgubG9nKSAtIHggLSBsb2dHYW1tYShzKSAtIGYubG9nKS5leHAKCQkJfSB7CgkJCQkoKHMgKiB4LmxvZykgLSB4IC0gZi5sb2cpLmV4cAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_x, _s, _regularize) {
    /* Statements */
    return _if_3(
      _verticalLine_2(
        _lessThanSignEqualsSign_2(_x, 1.1),
        sl.annotateFunction(function () {
          /* Statements */
          return _lessThanSignEqualsSign_2(_x, _s);
        }, []),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _regularize,
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              1.0,
              _lowerIncompleteGamma_3(_x, _s, _regularize),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _gamma_1(_s),
              _lowerIncompleteGamma_3(_x, _s, _regularize),
            );
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _f = _hyphenMinus_2(_plusSign_2(1.0, _x), _s);
        let _c = _f;
        let _d = 0.0;
        let _i = 1.0;
        let _chg = null;
        _doWhileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            let _a = _asterisk_2(_i, _hyphenMinus_2(_s, _i));
            let _b = _hyphenMinus_2(
              _plusSign_2(
                _plusSign_2(_lessThanSignLessThanSign_2(_i, 1.0), 1.0),
                _x,
              ),
              _s,
            );
            _d = _plusSign_2(_b, _asterisk_2(_a, _d));
            _c = _plusSign_2(_b, _solidus_2(_a, _c));
            _d = _solidus_2(1.0, _d);
            _chg = _asterisk_2(_c, _d);
            _f = _asterisk_2(_f, _chg);
            return _i = _plusSign_2(_i, 1.0);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _lessThanSign_2(_i, 10000.0),
              sl.annotateFunction(function () {
                /* Statements */
                let _epsilon = _times_2(1.0, _power_2(10.0, -12.0));
                return _greaterThanSign_2(_hyphenMinus_2(_chg, 1.0), _epsilon);
              }, []),
            );
          }, []),
        );
        return _if_3(
          _regularize,
          sl.annotateFunction(function () {
            /* Statements */
            return _exp_1(
              _hyphenMinus_2(
                _hyphenMinus_2(
                  _hyphenMinus_2(_asterisk_2(_s, _log_1(_x)), _x),
                  _logGamma_1(_s),
                ),
                _log_1(_f),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _exp_1(
              _hyphenMinus_2(
                _hyphenMinus_2(_asterisk_2(_s, _log_1(_x)), _x),
                _log_1(_f),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "s", "regularize"]),
]]);
_declareMethodList_3(["Complex"], "Gamma", [[
  ["gamma"],
  ["z"],
  "eyA6eiB8CgkJKHouaW1hZ2luYXJ5ID0gMC4wKS5pZiB7CgkJCXoucmVhbC5nYW1tYQoJCX0gewoJCQkoei5yZWFsIDwgMC41KS5pZiB7CgkJCQkxLjAucGkgLyB6LnBpLnNpbiAvICgxLjAgLSB6KS5nYW1tYQoJCQl9IHsKCQkJCWxldCBuID0geiAtIDEuMDsKCQkJCWxldCBnYW1tYUcgPSA0Ljc0MjE4NzU7CgkJCQlsZXQgZ2FtbWFQID0gWwoJCQkJCTAuOTk5OTk5OTk5OTk5OTk3MDkxODIsCgkJCQkJNTcuMTU2MjM1NjY1ODYyOTIzNTE3LAoJCQkJCS01OS41OTc5NjAzNTU0NzU0OTEyNDgsCgkJCQkJMTQuMTM2MDk3OTc0NzQxNzQ3MTc0LAoJCQkJCS0wLjQ5MTkxMzgxNjA5NzYyMDE5OTc4LAoJCQkJCTAuMzM5OTQ2NDk5ODQ4MTE4ODg2OTlFLTQsCgkJCQkJMC40NjUyMzYyODkyNzA0ODU3NTY2NUUtNCwKCQkJCQktMC45ODM3NDQ3NTMwNDg3OTU2NDY3N0UtNCwKCQkJCQkwLjE1ODA4ODcwMzIyNDkxMjQ4ODg0RS0zLAoJCQkJCS0wLjIxMDI2NDQ0MTcyNDEwNDg4MzE5RS0zLAoJCQkJCTAuMjE3NDM5NjE4MTE1MjEyNjQzMjBFLTMsCgkJCQkJLTAuMTY0MzE4MTA2NTM2NzYzODkwMjJFLTMsCgkJCQkJMC44NDQxODIyMzk4Mzg1Mjc0MzI5M0UtNCwKCQkJCQktMC4yNjE5MDgzODQwMTU4MTQwODY3MEUtNCwKCQkJCQkwLjM2ODk5MTgyNjU5NTMxNjIyNzA0RS01CgkJCQldOwoJCQkJbGV0IHQgPSBuICsgZ2FtbWFHICsgMC41OwoJCQkJbGV0IHggPSBDb21wbGV4KGdhbW1hUFsxTF0sIDAuMCk7CgkJCQkyLnRvRG8oZ2FtbWFQLnNpemUpIHsgOmkgfAoJCQkJCXggOj0geCArIChnYW1tYVBbaV0gLyAobiArIChpIC0gMS4wKSkpCgkJCQl9OwoJCQkJMi4wLnBpLnNxcnQgKiAodCBeIChuICsgMC41KSkgKiAoMC4wIC0gdCkuZXhwICogeAoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_z) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_imaginary_1(_z), 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _gamma_1(_real_1(_z));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_real_1(_z), 0.5),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _solidus_2(_pi_1(1.0), _sin_1(_pi_1(_z))),
              _gamma_1(_hyphenMinus_2(1.0, _z)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _n = _hyphenMinus_2(_z, 1.0);
            let _gammaG = 4.7421875;
            let _gammaP = [
              0.99999999999999709182,
              57.156235665862923517,
              -59.597960355475491248,
              14.136097974741747174,
              -0.49191381609762019978,
              _times_2(0.33994649984811888699, _power_2(10.0, -4.0)),
              _times_2(0.46523628927048575665, _power_2(10.0, -4.0)),
              _times_2(-0.98374475304879564677, _power_2(10.0, -4.0)),
              _times_2(0.15808870322491248884, _power_2(10.0, -3.0)),
              _times_2(-0.21026444172410488319, _power_2(10.0, -3.0)),
              _times_2(0.21743961811521264320, _power_2(10.0, -3.0)),
              _times_2(-0.16431810653676389022, _power_2(10.0, -3.0)),
              _times_2(0.84418223983852743293, _power_2(10.0, -4.0)),
              _times_2(-0.26190838401581408670, _power_2(10.0, -4.0)),
              _times_2(0.36899182659531622704, _power_2(10.0, -5.0)),
            ];
            let _t = _plusSign_2(_plusSign_2(_n, _gammaG), 0.5);
            let _x = _Complex_2(_at_2(_gammaP, 1n), 0.0);
            _toDo_3(
              2n,
              _size_1(_gammaP),
              sl.annotateFunction(function (_i) {
                /* Statements */
                return _x = _plusSign_2(
                  _x,
                  _solidus_2(
                    _at_2(_gammaP, _i),
                    _plusSign_2(_n, _hyphenMinus_2(_i, 1.0)),
                  ),
                );
              }, ["i"]),
            );
            return _asterisk_2(
              _asterisk_2(
                _asterisk_2(
                  _sqrt_1(_pi_1(2.0)),
                  _circumflexAccent_2(_t, _plusSign_2(_n, 0.5)),
                ),
                _exp_1(_hyphenMinus_2(0.0, _t)),
              ),
              _x,
            );
          }, []),
        );
      }, []),
    );
  }, ["z"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Gamma", [[
  ["pochhammer"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJKGEgKyAwTC50byhuIC0gMUwpKS5wcm9kdWN0Cgl9",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    return _product_1(_plusSign_2(_a, _to_2(0n, _hyphenMinus_2(_n, 1n))));
  }, ["a", "n"]),
]]);
_declareMethodList_3(["@Number"], "Gamma", [[
  ["pochhammer"],
  ["a", "n"],
  "eyA6YSA6biB8CgkJbGV0IHAgPSBnYW1tYShhICsgbik7CgkJbGV0IHEgPSBnYW1tYShhKTsKCQlwIC8gcQoJfQ==",
  sl.annotateFunction(function (_a, _n) {
    /* Statements */
    let _p = _gamma_1(_plusSign_2(_a, _n));
    let _q = _gamma_1(_a);
    return _solidus_2(_p, _q);
  }, ["a", "n"]),
], [
  ["qPochhammer"],
  ["a", "q", "n"],
  "eyA6YSA6cSA6biB8CgkJMEwudG8obiAtIDFMKS5wcm9kdWN0IHsgOmsgfAoJCQkoMUwgLSAoYSAqIChxIF4gaykpKQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _q, _n) {
    /* Statements */
    return _product_2(
      _to_2(0n, _hyphenMinus_2(_n, 1n)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return (_hyphenMinus_2(
          1n,
          _asterisk_2(_a, _circumflexAccent_2(_q, _k)),
        ));
      }, ["k"]),
    );
  }, ["a", "q", "n"]),
]]);
_declareMethodList_3(["@ImplicitFloat"], "Gamma", [[
  ["beta"],
  ["self", "operand"],
  "eyA6c2VsZiA6b3BlcmFuZCB8CgkJRmxvYXQoc2VsZikuYmV0YShvcGVyYW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _operand) {
    /* Statements */
    return _beta_2(_Float_1(_self), _operand);
  }, ["self", "operand"]),
], [
  ["betaRegularized"],
  ["x", "a", "b"],
  "eyA6eCA6YSA6YiB8CgkJRmxvYXQoeCkuYmV0YVJlZ3VsYXJpemVkKAoJCQlGbG9hdChhKSwKCQkJRmxvYXQoYikKCQkpCgl9",
  sl.annotateFunction(function (_x, _a, _b) {
    /* Statements */
    return _betaRegularized_3(_Float_1(_x), _Float_1(_a), _Float_1(_b));
  }, ["x", "a", "b"]),
], [
  ["gamma"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikuZ2FtbWEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _gamma_1(_Float_1(_self));
  }, ["self"]),
], [
  ["incompleteGamma"],
  ["x", "a"],
  "eyA6eCA6YSB8CgkJRmxvYXQoeCkuaW5jb21wbGV0ZUdhbW1hKAoJCQlGbG9hdChhKQoJCSkKCX0=",
  sl.annotateFunction(function (_x, _a) {
    /* Statements */
    return _incompleteGamma_2(_Float_1(_x), _Float_1(_a));
  }, ["x", "a"]),
], [
  ["logGamma"],
  ["self"],
  "eyA6c2VsZiB8CgkJRmxvYXQoc2VsZikubG9nR2FtbWEKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _logGamma_1(_Float_1(_self));
  }, ["self"]),
]]);
