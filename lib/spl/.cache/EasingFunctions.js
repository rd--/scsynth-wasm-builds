_declareMethodList_3(["Float"], "EasingFunctions", [[
  ["easeBounceFunction"],
  ["t", "c", "a"],
  "eyA6dCA6YyA6YSB8CgkJKHQgPSAxLjApLmlmIHsKCQkJYwoJCX0gewoJCQkodCA8ICg0LjAgLyAxMS4wKSkuaWYgewoJCQkJYyAqIDcuNTYyNSAqIHQgKiB0CgkJCX0gewoJCQkJKHQgPCAoOC4wIC8gMTEuMCkpLmlmIHsKCQkJCQl0IDo9IHQgLSAoNi4wIC8gMTEuMCk7CgkJCQkJKDAuMCAtIGEpICogKDEgLSAoNy41NjI1ICogdCAqIHQgKyAwLjc1KSkgKyBjCgkJCQl9IHsKCQkJCQkodCA8ICgxMC4wIC8gMTEuMCkpLmlmIHsKCQkJCQkJdCA6PSB0IC0gKDkuMCAvIDExLjApOwoJCQkJCQkoMC4wIC0gYSkgKiAoMSAtICg3LjU2MjUgKiB0ICogdCArIDAuOTM3NSkpICsgYwoJCQkJCX0gewoJCQkJCQl0IDo9IHQgLSAoMjEgLyAyMik7CgkJCQkJCSgwLjAgLSBhKSAqICgxIC0gKDcuNTYyNSAqIHQgKiB0ICsgMC45ODQzNzUpKSArIGMKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_t, _c, _a) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _c;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_t, _solidus_2(4.0, 11.0)),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(_asterisk_2(_asterisk_2(_c, 7.5625), _t), _t);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _lessThanSign_2(_t, _solidus_2(8.0, 11.0)),
              sl.annotateFunction(function () {
                /* Statements */
                _t = _hyphenMinus_2(_t, _solidus_2(6.0, 11.0));
                return _plusSign_2(
                  _asterisk_2(
                    _hyphenMinus_2(0.0, _a),
                    _hyphenMinus_2(
                      1n,
                      _plusSign_2(
                        _asterisk_2(_asterisk_2(7.5625, _t), _t),
                        0.75,
                      ),
                    ),
                  ),
                  _c,
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _lessThanSign_2(_t, _solidus_2(10.0, 11.0)),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _t = _hyphenMinus_2(_t, _solidus_2(9.0, 11.0));
                    return _plusSign_2(
                      _asterisk_2(
                        _hyphenMinus_2(0.0, _a),
                        _hyphenMinus_2(
                          1n,
                          _plusSign_2(
                            _asterisk_2(_asterisk_2(7.5625, _t), _t),
                            0.9375,
                          ),
                        ),
                      ),
                      _c,
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _t = _hyphenMinus_2(_t, _solidus_2(21n, 22n));
                    return _plusSign_2(
                      _asterisk_2(
                        _hyphenMinus_2(0.0, _a),
                        _hyphenMinus_2(
                          1n,
                          _plusSign_2(
                            _asterisk_2(_asterisk_2(7.5625, _t), _t),
                            0.984375,
                          ),
                        ),
                      ),
                      _c,
                    );
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["t", "c", "a"]),
], [
  ["easeInArcTan"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWFyY1RhbigodCAtIDEuMCkgKiBhKSAvIGFyY1RhbihhKSArIDEuMAoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _plusSign_2(
        _solidus_2(
          _arcTan_1(_asterisk_2(_hyphenMinus_2(_t, 1.0), _a)),
          _arcTan_1(_a),
        ),
        1.0,
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInBack"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCXQgKiB0ICogKChhICsgMS4wKSAqIHQgLSBhKQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _asterisk_2(
        _asterisk_2(_t, _t),
        _hyphenMinus_2(_asterisk_2(_plusSign_2(_a, 1.0), _t), _a),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInBounce"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCTEuMCAtIGVhc2VCb3VuY2VGdW5jdGlvbigxLjAgLSB0LCAxLjAsIGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _hyphenMinus_2(
        1.0,
        _easeBounceFunction_3(_hyphenMinus_2(1.0, _t), 1.0, _a),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInCircular"],
  ["t"],
  "eyA6dCB8CgkJMC4wIC0gKHNxcnQoMS4wIC0gKHQgKiB0KSkgLSAxLjApCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _hyphenMinus_2(
      0.0,
      _hyphenMinus_2(_sqrt_1(_hyphenMinus_2(1.0, _asterisk_2(_t, _t))), 1.0),
    );
  }, ["t"]),
], [
  ["easeInCubic"],
  ["t"],
  "eyA6dCB8CgkJdCAqIHQgKiB0Cgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_asterisk_2(_t, _t), _t);
  }, ["t"]),
], [
  ["easeInElastic"],
  ["t", "b", "c", "d", "a", "p"],
  "eyA6dCA6YiA6YyA6ZCA6YSA6cCB8CgkJKHQgPSAwLjApLmlmIHsKCQkJYgoJCX0gewoJCQlsZXQgdEFkaiA9IHQgLyBkOwoJCQkodEFkaiA9IDEuMCkuaWYgewoJCQkJYiArIGMKCQkJfSB7CgkJCQlsZXQgcyA9IChhIDwgYWJzKGMpKS5pZiB7CgkJCQkJYSA6PSBjOwoJCQkJCXAgLyA0LjAKCQkJCX0gewoJCQkJCXAgLyAyLjAucGkgKiBhcmNTaW4oYyAvIGEpCgkJCQl9OwoJCQkJdEFkaiA6PSB0QWRqIC0gMS4wOwoJCQkJMC4wIC0gKGEgKiAoMi4wIF4gKDEwLjAgKiB0QWRqKSkgKiBzaW4oKHRBZGogKiBkIC0gcykgKiAyLjAucGkgLyBwKSkgKyBiCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_t, _b, _c, _d, _a, _p) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_t, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _b;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _tAdj = _solidus_2(_t, _d);
        return _if_3(
          _equalsSign_2(_tAdj, 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_b, _c);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _s = _if_3(
              _lessThanSign_2(_a, _abs_1(_c)),
              sl.annotateFunction(function () {
                /* Statements */
                _a = _c;
                return _solidus_2(_p, 4.0);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _solidus_2(_p, _pi_1(2.0)),
                  _arcSin_1(_solidus_2(_c, _a)),
                );
              }, []),
            );
            _tAdj = _hyphenMinus_2(_tAdj, 1.0);
            return _plusSign_2(
              _hyphenMinus_2(
                0.0,
                _asterisk_2(
                  _asterisk_2(
                    _a,
                    _circumflexAccent_2(2.0, _asterisk_2(10.0, _tAdj)),
                  ),
                  _sin_1(
                    _solidus_2(
                      _asterisk_2(
                        _hyphenMinus_2(_asterisk_2(_tAdj, _d), _s),
                        _pi_1(2.0),
                      ),
                      _p,
                    ),
                  ),
                ),
              ),
              _b,
            );
          }, []),
        );
      }, []),
    );
  }, ["t", "b", "c", "d", "a", "p"]),
], [
  ["easeInElastic"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJeyA6dCB8CgkJCWVhc2VJbkVsYXN0aWModCwgMC4wLCAxLjAsIDEuMCwgYSwgcCkKCQl9Cgl9",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeInElastic_6(_t, 0.0, 1.0, 1.0, _a, _p);
    }, ["t"]);
  }, ["a", "p"]),
], [
  ["easeInExponential"],
  ["t"],
  "eyA6dCB8CgkJMi4wIF4gKDEwLjAgKiAodCAtIDEuMCkpCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _circumflexAccent_2(2.0, _asterisk_2(10.0, _hyphenMinus_2(_t, 1.0)));
  }, ["t"]),
], [
  ["easeInOutArcTan"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWFyY1RhbigodCAtIDAuNSkgKiBhKSAvICgyLjAgKiBhcmNUYW4oMC41ICogYSkpICsgMC41CgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _plusSign_2(
        _solidus_2(
          _arcTan_1(_asterisk_2(_hyphenMinus_2(_t, 0.5), _a)),
          _asterisk_2(2.0, _arcTan_1(_asterisk_2(0.5, _a))),
        ),
        0.5,
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInOutBack"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWxldCBhMiA9IGEgKiAxLjUyNTsKCQkJdCA6PSB0ICogMi4wOwoJCQkodCA8IDEuMCkuaWYgewoJCQkJMC41ICogKHQgKiB0ICogKChhMiArIDEuMCkgKiB0IC0gYTIpKQoJCQl9IHsKCQkJCWxldCB0MiA9IHQgLSAyLjA7CgkJCQkwLjUgKiAodDIgKiB0MiAqICgoYTIgKyAxLjApICogdDIgKyBhMikgKyAyLjApCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      let _a2 = _asterisk_2(_a, 1.525);
      _t = _asterisk_2(_t, 2.0);
      return _if_3(
        _lessThanSign_2(_t, 1.0),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            0.5,
            _asterisk_2(
              _asterisk_2(_t, _t),
              _hyphenMinus_2(_asterisk_2(_plusSign_2(_a2, 1.0), _t), _a2),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _t2 = _hyphenMinus_2(_t, 2.0);
          return _asterisk_2(
            0.5,
            _plusSign_2(
              _asterisk_2(
                _asterisk_2(_t2, _t2),
                _plusSign_2(_asterisk_2(_plusSign_2(_a2, 1.0), _t2), _a2),
              ),
              2.0,
            ),
          );
        }, []),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInOutBounce"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGluLzEgPSBhLmVhc2VJbkJvdW5jZTsKCQlsZXQgb3V0LzEgPSBhLmVhc2VPdXRCb3VuY2U7CgkJeyA6dCB8CgkJCSh0IDwgMC41KS5pZiB7CgkJCQlpbigyLjAgKiB0KSAvIDIuMAoJCQl9IHsKCQkJCSh0ID0gMS4wKS5pZiB7CgkJCQkJMS4wCgkJCQl9IHsKCQkJCQlvdXQoMi4wICogdCAtIDEuMCkgLyAyLjAgKyAwLjUKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _in_1 = _easeInBounce_1(_a);
    sl.splArityCheck(_in_1, 1, "Initializer: _in_1");
    let _out_1 = _easeOutBounce_1(_a);
    sl.splArityCheck(_out_1, 1, "Initializer: _out_1");
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_t, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_in_1(_asterisk_2(2.0, _t)), 2.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_t, 1.0),
            sl.annotateFunction(function () {
              /* Statements */
              return 1.0;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _solidus_2(
                  _out_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
                  2.0,
                ),
                0.5,
              );
            }, []),
          );
        }, []),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeInOutCircular"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0ICogMi4wOwoJCSh0IDwgMS4wKS5pZiB7CgkJCS0wLjUgKiAoc3FydCgxLjAgLSAodCAqIHQpKSAtIDEuMCkKCQl9IHsKCQkJbGV0IHogPSB0IC0gMi4wOwoJCQkwLjUgKiAoc3FydCgxLjAgLSAoeiAqIHopKSArIDEuMCkKCQl9Cgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _asterisk_2(_t, 2.0);
    return _if_3(
      _lessThanSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          -0.5,
          _hyphenMinus_2(
            _sqrt_1(_hyphenMinus_2(1.0, _asterisk_2(_t, _t))),
            1.0,
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _hyphenMinus_2(_t, 2.0);
        return _asterisk_2(
          0.5,
          _plusSign_2(_sqrt_1(_hyphenMinus_2(1.0, _asterisk_2(_z, _z))), 1.0),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutCubic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0ICogMi4wOwoJCSh0IDwgMS4wKS5pZiB7CgkJCTAuNSAqIHQgKiB0ICogdAoJCX0gewoJCQl0IDo9IHQgLSAyLjA7CgkJCTAuNSAqICh0ICogdCAqIHQgKyAyLjApCgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _asterisk_2(_t, 2.0);
    return _if_3(
      _lessThanSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_asterisk_2(_asterisk_2(0.5, _t), _t), _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _t = _hyphenMinus_2(_t, 2.0);
        return _asterisk_2(
          0.5,
          _plusSign_2(_asterisk_2(_asterisk_2(_t, _t), _t), 2.0),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutElastic"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJeyA6dCB8CgkJCSh0ID0gMC4wKS5pZiB7CgkJCQkwLjAKCQkJfSB7CgkJCQl0IDo9IHQgKiAyLjA7CgkJCQkodCA9IDIuMCkuaWYgewoJCQkJCTEuMAoJCQkJfSB7CgkJCQkJbGV0IHMgPSAoYSA8IDEuMCkuaWYgewoJCQkJCQlhIDo9IDEuMDsKCQkJCQkJcCAvIDQuMAoJCQkJCX0gewoJCQkJCQlwIC8gMi4wLnBpICogYXJjU2luKDEuMCAvIGEpCgkJCQkJfTsKCQkJCQkodCA8IDEuMCkuaWYgewoJCQkJCQktMC41ICogKGEgKiAoMi4wIF4gKDEwLjAgKiAodCAtIDEuMCkpKSAqIHNpbigodCAtIDEuMCAtIHMpICogMi4wLnBpIC8gcCkpCgkJCQkJfSB7CgkJCQkJCWEgKiAoMi4wIF4gKC0xMC4wICogKHQgLSAxLjApKSkgKiBzaW4oKHQgLSAxLjAgLSBzKSAqIDIuMC5waSAvIHApICogMC41ICsgMS4wCgkJCQkJfQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_t, 0.0),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _t = _asterisk_2(_t, 2.0);
          return _if_3(
            _equalsSign_2(_t, 2.0),
            sl.annotateFunction(function () {
              /* Statements */
              return 1.0;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _s = _if_3(
                _lessThanSign_2(_a, 1.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  _a = 1.0;
                  return _solidus_2(_p, 4.0);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _asterisk_2(
                    _solidus_2(_p, _pi_1(2.0)),
                    _arcSin_1(_solidus_2(1.0, _a)),
                  );
                }, []),
              );
              return _if_3(
                _lessThanSign_2(_t, 1.0),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _asterisk_2(
                    -0.5,
                    _asterisk_2(
                      _asterisk_2(
                        _a,
                        _circumflexAccent_2(
                          2.0,
                          _asterisk_2(10.0, _hyphenMinus_2(_t, 1.0)),
                        ),
                      ),
                      _sin_1(
                        _solidus_2(
                          _asterisk_2(
                            _hyphenMinus_2(_hyphenMinus_2(_t, 1.0), _s),
                            _pi_1(2.0),
                          ),
                          _p,
                        ),
                      ),
                    ),
                  );
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _plusSign_2(
                    _asterisk_2(
                      _asterisk_2(
                        _asterisk_2(
                          _a,
                          _circumflexAccent_2(
                            2.0,
                            _asterisk_2(-10.0, _hyphenMinus_2(_t, 1.0)),
                          ),
                        ),
                        _sin_1(
                          _solidus_2(
                            _asterisk_2(
                              _hyphenMinus_2(_hyphenMinus_2(_t, 1.0), _s),
                              _pi_1(2.0),
                            ),
                            _p,
                          ),
                        ),
                      ),
                      0.5,
                    ),
                    1.0,
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["t"]);
  }, ["a", "p"]),
], [
  ["easeInOutExponential"],
  ["t"],
  "eyA6dCB8CgkJKHQgPSAwLjApLmlmIHsKCQkJMC4wCgkJfSB7CgkJCSh0ID0gMS4wKS5pZiB7CgkJCQkxLjAKCQkJfSB7CgkJCQl0IDo9IHQgKiAyLjA7CgkJCQkodCA8IDEuMCkuaWYgewoJCQkJCTAuNSAqICgyLjAgXiAoMTAuMCAqICh0IC0gMS4wKSkpCgkJCQl9IHsKCQkJCQkwLjUgKiAoMC4wIC0gKDIuMCBeICgtMTAuMCAqICh0IC0gMS4wKSkpICsgMi4wKQoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_t, 0.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 0.0;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_t, 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return 1.0;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _t = _asterisk_2(_t, 2.0);
            return _if_3(
              _lessThanSign_2(_t, 1.0),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  0.5,
                  _circumflexAccent_2(
                    2.0,
                    _asterisk_2(10.0, _hyphenMinus_2(_t, 1.0)),
                  ),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  0.5,
                  _plusSign_2(
                    _hyphenMinus_2(
                      0.0,
                      _circumflexAccent_2(
                        2.0,
                        _asterisk_2(-10.0, _hyphenMinus_2(_t, 1.0)),
                      ),
                    ),
                    2.0,
                  ),
                );
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutQuadratic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0ICogMi4wOwoJCSh0IDwgMS4wKS5pZiB7CgkJCTAuNSAqIHQgKiB0CgkJfSB7CgkJCS0wLjUgKiAodCAtIDEuMCAqICh0IC0gMy4wKSAtIDEuMCkKCQl9Cgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _asterisk_2(_t, 2.0);
    return _if_3(
      _lessThanSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_asterisk_2(0.5, _t), _t);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          -0.5,
          _hyphenMinus_2(
            _asterisk_2(_hyphenMinus_2(_t, 1.0), _hyphenMinus_2(_t, 3.0)),
            1.0,
          ),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutQuartic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0ICogMi4wOwoJCSh0IDwgMS4wKS5pZiB7CgkJCTAuNSAqIHQgKiB0ICogdCAqIHQKCQl9IHsKCQkJbGV0IHogPSB0IC0gMi4wOwoJCQktMC41ICogKHogKiB6ICogeiAqIHogLSAyLjApCgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _asterisk_2(_t, 2.0);
    return _if_3(
      _lessThanSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(_asterisk_2(_asterisk_2(0.5, _t), _t), _t),
          _t,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _hyphenMinus_2(_t, 2.0);
        return _asterisk_2(
          -0.5,
          _hyphenMinus_2(
            _asterisk_2(_asterisk_2(_asterisk_2(_z, _z), _z), _z),
            2.0,
          ),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutQuintic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0ICogMi4wOwoJCSh0IDwgMS4wKS5pZiB7CgkJCTAuNSAqIHQgKiB0ICogdCAqIHQgKiB0CgkJfSB7CgkJCWxldCB6ID0gdCAtIDIuMDsKCQkJMC41ICogKHogKiB6ICogeiAqIHogKiB6ICsgMi4wKQoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _asterisk_2(_t, 2.0);
    return _if_3(
      _lessThanSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _asterisk_2(_asterisk_2(_asterisk_2(0.5, _t), _t), _t),
            _t,
          ),
          _t,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _z = _hyphenMinus_2(_t, 2.0);
        return _asterisk_2(
          0.5,
          _plusSign_2(
            _asterisk_2(
              _asterisk_2(_asterisk_2(_asterisk_2(_z, _z), _z), _z),
              _z,
            ),
            2.0,
          ),
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeInOutSine"],
  ["t"],
  "eyA6dCB8CgkJLTAuNSAqIChjb3ModC5waSkgLSAxLjApCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(-0.5, _hyphenMinus_2(_cos_1(_pi_1(_t)), 1.0));
  }, ["t"]),
], [
  ["easeInQuadratic"],
  ["t"],
  "eyA6dCB8CgkJdCAqIHQKCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_t, _t);
  }, ["t"]),
], [
  ["easeInQuartic"],
  ["t"],
  "eyA6dCB8CgkJdCAqIHQgKiB0ICogdAoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t);
  }, ["t"]),
], [
  ["easeInQuintic"],
  ["t"],
  "eyA6dCB8CgkJdCAqIHQgKiB0ICogdCAqIHQKCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(
      _asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t),
      _t,
    );
  }, ["t"]),
], [
  ["easeInSine"],
  ["t"],
  "eyA6dCB8CgkJMC4wIC0gY29zKHQucGkgLyAyLjApICsgMS4wCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(0.0, _cos_1(_solidus_2(_pi_1(_t), 2.0))),
      1.0,
    );
  }, ["t"]),
], [
  ["easeNone"],
  ["t"],
  "eyA6dCB8CgkJdAoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _t;
  }, ["t"]),
], [
  ["easeOutArcTan"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWFyY1Rhbih0ICogYSkgLyBhcmNUYW4oYSkKCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _solidus_2(_arcTan_1(_asterisk_2(_t, _a)), _arcTan_1(_a));
    }, ["t"]);
  }, ["a"]),
], [
  ["easeOutBack"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCXQgOj0gdCAtIDEuMDsKCQkJdCAqIHQgKiAoKGEgKyAxLjApICogdCArIGEpICsgMS4wCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      _t = _hyphenMinus_2(_t, 1.0);
      return _plusSign_2(
        _asterisk_2(
          _asterisk_2(_t, _t),
          _plusSign_2(_asterisk_2(_plusSign_2(_a, 1.0), _t), _a),
        ),
        1.0,
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeOutBounce"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCWVhc2VCb3VuY2VGdW5jdGlvbih0LCAxLjAsIGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeBounceFunction_3(_t, 1.0, _a);
    }, ["t"]);
  }, ["a"]),
], [
  ["easeOutCircular"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0IC0gMS4wOwoJCXNxcnQoMSAtICh0ICogdCkpCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _sqrt_1(_hyphenMinus_2(1n, _asterisk_2(_t, _t)));
  }, ["t"]),
], [
  ["easeOutCubic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0IC0gMS4wOwoJCSh0ICogdCAqIHQpICsgMS4wCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _plusSign_2(_asterisk_2(_asterisk_2(_t, _t), _t), 1.0);
  }, ["t"]),
], [
  ["easeOutElastic"],
  ["t", "b", "c", "d", "a", "p"],
  "eyA6dCA6YiA6YyA6ZCA6YSA6cCB8CgkJKHQgPSAwKS5pZiB7CgkJCTAKCQl9IHsKCQkJKHQgPSAxLjApLmlmIHsKCQkJCWMKCQkJfSB7CgkJCQlsZXQgcyA9IChhIDwgYykuaWYgewoJCQkJCWEgOj0gYzsKCQkJCQlwIC8gNAoJCQkJfSB7CgkJCQkJcCAvIDIucGkgKiBhcmNTaW4oYyAvIGEpCgkJCQl9OwoJCQkJYSAqICgyLjAgXiAoLTEwICogdCkpICogc2luKCh0IC0gcykgKiAyLnBpIC8gcCkgKyBjCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_t, _b, _c, _d, _a, _p) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_t, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _equalsSign_2(_t, 1.0),
          sl.annotateFunction(function () {
            /* Statements */
            return _c;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _s = _if_3(
              _lessThanSign_2(_a, _c),
              sl.annotateFunction(function () {
                /* Statements */
                _a = _c;
                return _solidus_2(_p, 4n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _asterisk_2(
                  _solidus_2(_p, _pi_1(2n)),
                  _arcSin_1(_solidus_2(_c, _a)),
                );
              }, []),
            );
            return _plusSign_2(
              _asterisk_2(
                _asterisk_2(
                  _a,
                  _circumflexAccent_2(2.0, _asterisk_2(-10n, _t)),
                ),
                _sin_1(
                  _solidus_2(
                    _asterisk_2(_hyphenMinus_2(_t, _s), _pi_1(2n)),
                    _p,
                  ),
                ),
              ),
              _c,
            );
          }, []),
        );
      }, []),
    );
  }, ["t", "b", "c", "d", "a", "p"]),
], [
  ["easeOutElastic"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJeyA6dCB8CgkJCWVhc2VPdXRFbGFzdGljKHQsIDAuMCwgMS4wLCAxLjAsIGEsIHApCgkJfQoJfQ==",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeOutElastic_6(_t, 0.0, 1.0, 1.0, _a, _p);
    }, ["t"]);
  }, ["a", "p"]),
], [
  ["easeOutExponential"],
  ["t"],
  "eyA6dCB8CgkJKHQgPSAxLjApLmlmIHsKCQkJMQoJCX0gewoJCQkwLjAgLSAoMi4wIF4gKC0xMCAqIHQpKSArIDEuMAoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_t, 1.0),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _hyphenMinus_2(0.0, _circumflexAccent_2(2.0, _asterisk_2(-10n, _t))),
          1.0,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInBack"],
  ["a"],
  "eyA6YSB8CgkJbGV0IGluLzEgPSBhLmVhc2VJbkJhY2s7CgkJbGV0IG91dC8xID0gYS5lYXNlT3V0QmFjazsKCQl7IDp0IHwKCQkJKHQgPCAwLjUpLmlmIHsKCQkJCW91dCgyLjAgKiB0KSAvIDIuMAoJCQl9IHsKCQkJCWluKDIuMCAqIHQgLSAxLjApIC8gMi4wICsgMC41CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _in_1 = _easeInBack_1(_a);
    sl.splArityCheck(_in_1, 1, "Initializer: _in_1");
    let _out_1 = _easeOutBack_1(_a);
    sl.splArityCheck(_out_1, 1, "Initializer: _out_1");
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_t, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(_out_1(_asterisk_2(2.0, _t)), 2.0);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSign_2(
            _solidus_2(_in_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)), 2.0),
            0.5,
          );
        }, []),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeOutInBounce"],
  ["a"],
  "eyA6YSB8CgkJeyA6dCB8CgkJCSh0IDwgMC41KS5pZiB7CgkJCQllYXNlQm91bmNlRnVuY3Rpb24odCAqIDIuMCwgMC41LCBhKQoJCQl9IHsKCQkJCTEgLSBlYXNlQm91bmNlRnVuY3Rpb24oMi4wIC0gKDIuMCAqIHQpLCAwLjUsIGEpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_t, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _easeBounceFunction_3(_asterisk_2(_t, 2.0), 0.5, _a);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1n,
            _easeBounceFunction_3(
              _hyphenMinus_2(2.0, _asterisk_2(2.0, _t)),
              0.5,
              _a,
            ),
          );
        }, []),
      );
    }, ["t"]);
  }, ["a"]),
], [
  ["easeOutInCircular"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dENpcmN1bGFyKDIuMCAqIHQpIC8gMi4wCgkJfSB7CgkJCWVhc2VJbkNpcmN1bGFyKDIuMCAqIHQgLSAxLjApIC8gMi4wICsgMC41CgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutCircular_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInCircular_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInCubic"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dEN1YmljKDIuMCAqIHQpIC8gMi4wCgkJfSB7CgkJCWVhc2VJbkN1YmljKDIuMCAqIHQgLSAxLjApIC8gMi4wICsgMC41CgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutCubic_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInCubic_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInElastic"],
  ["a", "p"],
  "eyA6YSA6cCB8CgkJeyA6dCB8CgkJCSh0IDwgMC41KS5pZiB7CgkJCQllYXNlT3V0RWxhc3RpYyh0ICogMi4wLCAwLjAsIDAuNSwgMS4wLCBhLCBwKQoJCQl9IHsKCQkJCWVhc2VJbkVsYXN0aWMoMi4wICogdCAtIDEuMCwgMC41LCAwLjUsIDEuMCwgYSwgcCkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_t, 0.5),
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutElastic_6(_asterisk_2(_t, 2.0), 0.0, 0.5, 1.0, _a, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInElastic_6(
            _hyphenMinus_2(_asterisk_2(2.0, _t), 1.0),
            0.5,
            0.5,
            1.0,
            _a,
            _p,
          );
        }, []),
      );
    }, ["t"]);
  }, ["a", "p"]),
], [
  ["easeOutInExponential"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dEV4cG9uZW50aWFsKDIuMCAqIHQpIC8gMi4wCgkJfSB7CgkJCWVhc2VJbkV4cG9uZW50aWFsKDIuMCAqIHQgLSAxLjApIC8gMi4wICsgMC41CgkJfQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutExponential_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInExponential_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInQuadratic"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dFF1YWRyYXRpYyh0ICogMi4wKSAqIDAuNQoJCX0gewoJCQllYXNlSW5RdWFkcmF0aWMoMi4wICogdCAtIDEuMCkgKiAwLjUgKyAwLjUKCQl9Cgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _asterisk_2(_easeOutQuadratic_1(_asterisk_2(_t, 2.0)), 0.5);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _asterisk_2(
            _easeInQuadratic_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            0.5,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInQuartic"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dFF1YXJ0aWMoMi4wICogdCkgLyAyLjAKCQl9IHsKCQkJZWFzZUluUXVhcnRpYygyLjAgKiB0IC0gMS4wKSAvIDIuMCArIDAuNQoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutQuartic_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInQuartic_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInQuintic"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dFF1aW50aWMoMi4wICogdCkgLyAyLjAKCQl9IHsKCQkJZWFzZUluUXVpbnRpYygyLjAgKiB0IC0gMS4wKSAvIDIuMCArIDAuNQoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutQuintic_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInQuintic_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutInSine"],
  ["t"],
  "eyA6dCB8CgkJKHQgPCAwLjUpLmlmIHsKCQkJZWFzZU91dFNpbmUoMi4wICogdCkgLyAyLjAKCQl9IHsKCQkJZWFzZUluU2luZSgyLjAgKiB0IC0gMS4wKSAvIDIuMCArIDAuNQoJCX0KCX0=",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_t, 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(_easeOutSine_1(_asterisk_2(2.0, _t)), 2.0);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSign_2(
          _solidus_2(
            _easeInSine_1(_hyphenMinus_2(_asterisk_2(2.0, _t), 1.0)),
            2.0,
          ),
          0.5,
        );
      }, []),
    );
  }, ["t"]),
], [
  ["easeOutQuadratic"],
  ["t"],
  "eyA6dCB8CgkJKDAuMCAtIHQpICogKHQgLSAyLjApCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_hyphenMinus_2(0.0, _t), _hyphenMinus_2(_t, 2.0));
  }, ["t"]),
], [
  ["easeOutQuartic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0IC0gMS4wOwoJCTAuMCAtICh0ICogdCAqIHQgKiB0IC0gMS4wKQoJfQ==",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _hyphenMinus_2(
      0.0,
      _hyphenMinus_2(
        _asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t),
        1.0,
      ),
    );
  }, ["t"]),
], [
  ["easeOutQuintic"],
  ["t"],
  "eyA6dCB8CgkJdCA6PSB0IC0gMS4wOwoJCXQgKiB0ICogdCAqIHQgKiB0ICsgMS4wCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _plusSign_2(
      _asterisk_2(_asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t), _t),
      1.0,
    );
  }, ["t"]),
], [
  ["easeOutSine"],
  ["t"],
  "eyA6dCB8CgkJc2luKHQucGkgLyAyLjApCgl9",
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _sin_1(_solidus_2(_pi_1(_t), 2.0));
  }, ["t"]),
]]);
_declareMethodList_3(["String"], "EasingFunctions", [[
  ["easingFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYXNlT2YoWwoJCQknSW5RdWFkcmF0aWMnIC0+IHsgZWFzZUluUXVhZHJhdGljLzEgfSwKCQkJJ091dFF1YWRyYXRpYycgLT4geyBlYXNlT3V0UXVhZHJhdGljLzEgfSwKCQkJJ0luT3V0UXVhZHJhdGljJyAtPiB7IGVhc2VJbk91dFF1YWRyYXRpYy8xIH0sCgkJCSdPdXRJblF1YWRyYXRpYycgLT4geyBlYXNlT3V0SW5RdWFkcmF0aWMvMSB9LAoJCQknSW5DdWJpYycgLT4geyBlYXNlSW5DdWJpYy8xIH0sCgkJCSdPdXRDdWJpYycgLT4geyBlYXNlT3V0Q3ViaWMvMSB9LAoJCQknSW5PdXRDdWJpYycgLT4geyBlYXNlSW5PdXRDdWJpYy8xIH0sCgkJCSdPdXRJbkN1YmljJyAtPiB7IGVhc2VPdXRJbkN1YmljLzEgfSwKCQkJJ0luUXVhcnRpYycgLT4geyBlYXNlSW5RdWFydGljLzEgfSwKCQkJJ091dFF1YXJ0aWMnIC0+IHsgZWFzZU91dFF1YXJ0aWMvMSB9LAoJCQknSW5PdXRRdWFydGljJyAtPiB7IGVhc2VJbk91dFF1YXJ0aWMvMSB9LAoJCQknT3V0SW5RdWFydGljJyAtPiB7IGVhc2VPdXRJblF1YXJ0aWMvMSB9LAoJCQknSW5RdWludGljJyAtPiB7IGVhc2VJblF1aW50aWMvMSB9LAoJCQknT3V0UXVpbnRpYycgLT4geyBlYXNlT3V0UXVpbnRpYy8xIH0sCgkJCSdJbk91dFF1aW50aWMnIC0+IHsgZWFzZUluT3V0UXVpbnRpYy8xIH0sCgkJCSdPdXRJblF1aW50aWMnIC0+IHsgZWFzZU91dEluUXVpbnRpYy8xIH0sCgkJCSdJblNpbmUnIC0+IHsgZWFzZUluU2luZS8xIH0sCgkJCSdPdXRTaW5lJyAtPiB7IGVhc2VPdXRTaW5lLzEgfSwKCQkJJ0luT3V0U2luZScgLT4geyBlYXNlSW5PdXRTaW5lLzEgfSwKCQkJJ091dEluU2luZScgLT4geyBlYXNlT3V0SW5TaW5lLzEgfSwKCQkJJ0luRXhwb25lbnRpYWwnIC0+IHsgZWFzZUluRXhwb25lbnRpYWwvMSB9LAoJCQknT3V0RXhwb25lbnRpYWwnIC0+IHsgZWFzZU91dEV4cG9uZW50aWFsLzEgfSwKCQkJJ0luT3V0RXhwb25lbnRpYWwnIC0+IHsgZWFzZUluT3V0RXhwb25lbnRpYWwvMSB9LAoJCQknT3V0SW5FeHBvbmVudGlhbCcgLT4geyBlYXNlT3V0SW5FeHBvbmVudGlhbC8xIH0sCgkJCSdJbkNpcmN1bGFyJyAtPiB7IGVhc2VJbkNpcmN1bGFyLzEgfSwKCQkJJ091dENpcmN1bGFyJyAtPiB7IGVhc2VPdXRDaXJjdWxhci8xIH0sCgkJCSdJbk91dENpcmN1bGFyJyAtPiB7IGVhc2VJbk91dENpcmN1bGFyLzEgfSwKCQkJJ091dEluQ2lyY3VsYXInIC0+IHsgZWFzZU91dEluQ2lyY3VsYXIvMSB9LAoJCQknSW5Cb3VuY2UnIC0+IHsgZWFzZUluQm91bmNlKDEuNzAxNTgpIH0sCgkJCSdPdXRCb3VuY2UnIC0+IHsgZWFzZU91dEJvdW5jZSgxLjcwMTU4KSB9LAoJCQknSW5PdXRCb3VuY2UnIC0+IHsgZWFzZUluT3V0Qm91bmNlKDEuNzAxNTgpIH0sCgkJCSdPdXRJbkJvdW5jZScgLT4geyBlYXNlT3V0SW5Cb3VuY2UoMS43MDE1OCkgfSwKCQkJJ0luQmFjaycgLT4geyAgZWFzZUluQmFjaygxLjcwMTU4KSB9LAoJCQknT3V0QmFjaycgLT4geyBlYXNlT3V0QmFjaygxLjcwMTU4KSB9LAoJCQknSW5PdXRCYWNrJyAtPiB7IGVhc2VJbk91dEJhY2soMS43MDE1OCkgfSwKCQkJJ091dEluQmFjaycgLT4geyBlYXNlT3V0SW5CYWNrKDEuNzAxNTgpIH0sCgkJCSdJbkVsYXN0aWMnIC0+IHsgZWFzZUluRWxhc3RpYygxLjAsIDEuMCkgfSwKCQkJJ091dEVsYXN0aWMnIC0+IHsgZWFzZU91dEVsYXN0aWMoMS4wLCAxLjApIH0sCgkJCSdJbk91dEVsYXN0aWMnIC0+IHsgZWFzZUluT3V0RWxhc3RpYygxLjAsIDEuMCkgfSwKCQkJJ091dEluRWxhc3RpYycgLT4geyBlYXNlT3V0SW5FbGFzdGljKDEuMCwgMS4wKSB9LAoJCQknSW5BcmNUYW4nIC0+IHsgZWFzZUluQXJjVGFuKDE1LjApIH0sCgkJCSdPdXRBcmNUYW4nIC0+IHsgZWFzZU91dEFyY1RhbigxNS4wKSB9LAoJCQknSW5PdXRBcmNUYW4nIC0+IHsgZWFzZUluT3V0QXJjVGFuKDE1LjApIH0KCQldKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _caseOf_2(_self, [
      _hyphenMinusGreaterThanSign_2(
        "InQuadratic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInQuadratic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutQuadratic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutQuadratic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutQuadratic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutQuadratic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInQuadratic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInQuadratic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InCubic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInCubic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutCubic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutCubic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutCubic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutCubic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInCubic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInCubic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InQuartic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInQuartic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutQuartic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutQuartic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutQuartic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutQuartic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInQuartic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInQuartic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InQuintic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInQuintic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutQuintic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutQuintic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutQuintic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutQuintic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInQuintic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInQuintic_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InSine",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInSine_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutSine",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutSine_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutSine",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutSine_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInSine",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInSine_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InExponential",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInExponential_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutExponential",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutExponential_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutExponential",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutExponential_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInExponential",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInExponential_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InCircular",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInCircular_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutCircular",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutCircular_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutCircular",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutCircular_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInCircular",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInCircular_1;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InBounce",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInBounce_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutBounce",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutBounce_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutBounce",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutBounce_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInBounce",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInBounce_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InBack",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInBack_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutBack",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutBack_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutBack",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutBack_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInBack",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInBack_1(1.70158);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InElastic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInElastic_2(1.0, 1.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutElastic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutElastic_2(1.0, 1.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutElastic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutElastic_2(1.0, 1.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutInElastic",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutInElastic_2(1.0, 1.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InArcTan",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInArcTan_1(15.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "OutArcTan",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeOutArcTan_1(15.0);
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        "InOutArcTan",
        sl.annotateFunction(function () {
          /* Statements */
          return _easeInOutArcTan_1(15.0);
        }, []),
      ),
    ]);
  }, ["self"]),
]]);
