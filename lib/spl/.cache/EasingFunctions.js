sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeBounceFunction",
  ["t", "c", "a"],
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
  "{ :t :c :a |\n\t\t(t = 1.0).if {\n\t\t\tc\n\t\t} {\n\t\t\t(t < (4.0 / 11.0)).if {\n\t\t\t\tc * 7.5625 * t * t\n\t\t\t} {\n\t\t\t\t(t < (8.0 / 11.0)).if {\n\t\t\t\t\tt := t - (6.0 / 11.0);\n\t\t\t\t\t(0.0 - a) * (1 - (7.5625 * t * t + 0.75)) + c\n\t\t\t\t} {\n\t\t\t\t\t(t < (10.0 / 11.0)).if {\n\t\t\t\t\t\tt := t - (9.0 / 11.0);\n\t\t\t\t\t\t(0.0 - a) * (1 - (7.5625 * t * t + 0.9375)) + c\n\t\t\t\t\t} {\n\t\t\t\t\t\tt := t - (21 / 22);\n\t\t\t\t\t\t(0.0 - a) * (1 - (7.5625 * t * t + 0.984375)) + c\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInArcTan",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tarcTan((t - 1.0) * a) / arcTan(a) + 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInBack",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tt * t * ((a + 1.0) * t - a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInBounce",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\t1.0 - easeBounceFunction(1.0 - t, 1.0, a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInCircular",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _hyphenMinus_2(
      0.0,
      _hyphenMinus_2(_sqrt_1(_hyphenMinus_2(1.0, _asterisk_2(_t, _t))), 1.0),
    );
  }, ["t"]),
  "{ :t |\n\t\t0.0 - (sqrt(1.0 - (t * t)) - 1.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInCubic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_asterisk_2(_t, _t), _t);
  }, ["t"]),
  "{ :t |\n\t\tt * t * t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInElastic",
  ["t", "b", "c", "d", "a", "p"],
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
  "{ :t :b :c :d :a :p |\n\t\t(t = 0.0).if {\n\t\t\tb\n\t\t} {\n\t\t\tlet tAdj = t / d;\n\t\t\t(tAdj = 1.0).if {\n\t\t\t\tb + c\n\t\t\t} {\n\t\t\t\tlet s = (a < abs(c)).if {\n\t\t\t\t\ta := c;\n\t\t\t\t\tp / 4.0\n\t\t\t\t} {\n\t\t\t\t\tp / 2.0.pi * arcSin(c / a)\n\t\t\t\t};\n\t\t\t\ttAdj := tAdj - 1.0;\n\t\t\t\t0.0 - (a * (2.0 ^ (10.0 * tAdj)) * sin((tAdj * d - s) * 2.0.pi / p)) + b\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInElastic",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeInElastic_6(_t, 0.0, 1.0, 1.0, _a, _p);
    }, ["t"]);
  }, ["a", "p"]),
  "{ :a :p |\n\t\t{ :t |\n\t\t\teaseInElastic(t, 0.0, 1.0, 1.0, a, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInExponential",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _circumflexAccent_2(2.0, _asterisk_2(10.0, _hyphenMinus_2(_t, 1.0)));
  }, ["t"]),
  "{ :t |\n\t\t2.0 ^ (10.0 * (t - 1.0))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutArcTan",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tarcTan((t - 0.5) * a) / (2.0 * arcTan(0.5 * a)) + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutBack",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tlet a2 = a * 1.525;\n\t\t\tt := t * 2.0;\n\t\t\t(t < 1.0).if {\n\t\t\t\t0.5 * (t * t * ((a2 + 1.0) * t - a2))\n\t\t\t} {\n\t\t\t\tlet t2 = t - 2.0;\n\t\t\t\t0.5 * (t2 * t2 * ((a2 + 1.0) * t2 + a2) + 2.0)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutBounce",
  ["a"],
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
  "{ :a |\n\t\tlet in/1 = a.easeInBounce;\n\t\tlet out/1 = a.easeOutBounce;\n\t\t{ :t |\n\t\t\t(t < 0.5).if {\n\t\t\t\tin(2.0 * t) / 2.0\n\t\t\t} {\n\t\t\t\t(t = 1.0).if {\n\t\t\t\t\t1.0\n\t\t\t\t} {\n\t\t\t\t\tout(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutCircular",
  ["t"],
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
  "{ :t |\n\t\tt := t * 2.0;\n\t\t(t < 1.0).if {\n\t\t\t-0.5 * (sqrt(1.0 - (t * t)) - 1.0)\n\t\t} {\n\t\t\tlet z = t - 2.0;\n\t\t\t0.5 * (sqrt(1.0 - (z * z)) + 1.0)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutCubic",
  ["t"],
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
  "{ :t |\n\t\tt := t * 2.0;\n\t\t(t < 1.0).if {\n\t\t\t0.5 * t * t * t\n\t\t} {\n\t\t\tt := t - 2.0;\n\t\t\t0.5 * (t * t * t + 2.0)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutElastic",
  ["a", "p"],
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
  "{ :a :p |\n\t\t{ :t |\n\t\t\t(t = 0.0).if {\n\t\t\t\t0.0\n\t\t\t} {\n\t\t\t\tt := t * 2.0;\n\t\t\t\t(t = 2.0).if {\n\t\t\t\t\t1.0\n\t\t\t\t} {\n\t\t\t\t\tlet s = (a < 1.0).if {\n\t\t\t\t\t\ta := 1.0;\n\t\t\t\t\t\tp / 4.0\n\t\t\t\t\t} {\n\t\t\t\t\t\tp / 2.0.pi * arcSin(1.0 / a)\n\t\t\t\t\t};\n\t\t\t\t\t(t < 1.0).if {\n\t\t\t\t\t\t-0.5 * (a * (2.0 ^ (10.0 * (t - 1.0))) * sin((t - 1.0 - s) * 2.0.pi / p))\n\t\t\t\t\t} {\n\t\t\t\t\t\ta * (2.0 ^ (-10.0 * (t - 1.0))) * sin((t - 1.0 - s) * 2.0.pi / p) * 0.5 + 1.0\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutExponential",
  ["t"],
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
  "{ :t |\n\t\t(t = 0.0).if {\n\t\t\t0.0\n\t\t} {\n\t\t\t(t = 1.0).if {\n\t\t\t\t1.0\n\t\t\t} {\n\t\t\t\tt := t * 2.0;\n\t\t\t\t(t < 1.0).if {\n\t\t\t\t\t0.5 * (2.0 ^ (10.0 * (t - 1.0)))\n\t\t\t\t} {\n\t\t\t\t\t0.5 * (0.0 - (2.0 ^ (-10.0 * (t - 1.0))) + 2.0)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutQuadratic",
  ["t"],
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
  "{ :t |\n\t\tt := t * 2.0;\n\t\t(t < 1.0).if {\n\t\t\t0.5 * t * t\n\t\t} {\n\t\t\t-0.5 * (t - 1.0 * (t - 3.0) - 1.0)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutQuartic",
  ["t"],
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
  "{ :t |\n\t\tt := t * 2.0;\n\t\t(t < 1.0).if {\n\t\t\t0.5 * t * t * t * t\n\t\t} {\n\t\t\tlet z = t - 2.0;\n\t\t\t-0.5 * (z * z * z * z - 2.0)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutQuintic",
  ["t"],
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
  "{ :t |\n\t\tt := t * 2.0;\n\t\t(t < 1.0).if {\n\t\t\t0.5 * t * t * t * t * t\n\t\t} {\n\t\t\tlet z = t - 2.0;\n\t\t\t0.5 * (z * z * z * z * z + 2.0)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInOutSine",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(-0.5, _hyphenMinus_2(_cos_1(_pi_1(_t)), 1.0));
  }, ["t"]),
  "{ :t |\n\t\t-0.5 * (cos(t.pi) - 1.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInQuadratic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_t, _t);
  }, ["t"]),
  "{ :t |\n\t\tt * t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInQuartic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t);
  }, ["t"]),
  "{ :t |\n\t\tt * t * t * t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInQuintic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(
      _asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t),
      _t,
    );
  }, ["t"]),
  "{ :t |\n\t\tt * t * t * t * t\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeInSine",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _plusSign_2(
      _hyphenMinus_2(0.0, _cos_1(_solidus_2(_pi_1(_t), 2.0))),
      1.0,
    );
  }, ["t"]),
  "{ :t |\n\t\t0.0 - cos(t.pi / 2.0) + 1.0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeNone",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _t;
  }, ["t"]),
  "{ :t |\n\t\tt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutArcTan",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _solidus_2(_arcTan_1(_asterisk_2(_t, _a)), _arcTan_1(_a));
    }, ["t"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :t |\n\t\t\tarcTan(t * a) / arcTan(a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutBack",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\tt := t - 1.0;\n\t\t\tt * t * ((a + 1.0) * t + a) + 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutBounce",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeBounceFunction_3(_t, 1.0, _a);
    }, ["t"]);
  }, ["a"]),
  "{ :a |\n\t\t{ :t |\n\t\t\teaseBounceFunction(t, 1.0, a)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutCircular",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _sqrt_1(_hyphenMinus_2(1n, _asterisk_2(_t, _t)));
  }, ["t"]),
  "{ :t |\n\t\tt := t - 1.0;\n\t\tsqrt(1 - (t * t))\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutCubic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _plusSign_2(_asterisk_2(_asterisk_2(_t, _t), _t), 1.0);
  }, ["t"]),
  "{ :t |\n\t\tt := t - 1.0;\n\t\t(t * t * t) + 1.0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutElastic",
  ["t", "b", "c", "d", "a", "p"],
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
  "{ :t :b :c :d :a :p |\n\t\t(t = 0).if {\n\t\t\t0\n\t\t} {\n\t\t\t(t = 1.0).if {\n\t\t\t\tc\n\t\t\t} {\n\t\t\t\tlet s = (a < c).if {\n\t\t\t\t\ta := c;\n\t\t\t\t\tp / 4\n\t\t\t\t} {\n\t\t\t\t\tp / 2.pi * arcSin(c / a)\n\t\t\t\t};\n\t\t\t\ta * (2.0 ^ (-10 * t)) * sin((t - s) * 2.pi / p) + c\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutElastic",
  ["a", "p"],
  sl.annotateFunction(function (_a, _p) {
    /* Statements */
    return sl.annotateFunction(function (_t) {
      /* Statements */
      return _easeOutElastic_6(_t, 0.0, 1.0, 1.0, _a, _p);
    }, ["t"]);
  }, ["a", "p"]),
  "{ :a :p |\n\t\t{ :t |\n\t\t\teaseOutElastic(t, 0.0, 1.0, 1.0, a, p)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutExponential",
  ["t"],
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
  "{ :t |\n\t\t(t = 1.0).if {\n\t\t\t1\n\t\t} {\n\t\t\t0.0 - (2.0 ^ (-10 * t)) + 1.0\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInBack",
  ["a"],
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
  "{ :a |\n\t\tlet in/1 = a.easeInBack;\n\t\tlet out/1 = a.easeOutBack;\n\t\t{ :t |\n\t\t\t(t < 0.5).if {\n\t\t\t\tout(2.0 * t) / 2.0\n\t\t\t} {\n\t\t\t\tin(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInBounce",
  ["a"],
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
  "{ :a |\n\t\t{ :t |\n\t\t\t(t < 0.5).if {\n\t\t\t\teaseBounceFunction(t * 2.0, 0.5, a)\n\t\t\t} {\n\t\t\t\t1 - easeBounceFunction(2.0 - (2.0 * t), 0.5, a)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInCircular",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutCircular(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInCircular(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInCubic",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutCubic(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInCubic(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInElastic",
  ["a", "p"],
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
  "{ :a :p |\n\t\t{ :t |\n\t\t\t(t < 0.5).if {\n\t\t\t\teaseOutElastic(t * 2.0, 0.0, 0.5, 1.0, a, p)\n\t\t\t} {\n\t\t\t\teaseInElastic(2.0 * t - 1.0, 0.5, 0.5, 1.0, a, p)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInExponential",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutExponential(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInExponential(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInQuadratic",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutQuadratic(t * 2.0) * 0.5\n\t\t} {\n\t\t\teaseInQuadratic(2.0 * t - 1.0) * 0.5 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInQuartic",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutQuartic(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInQuartic(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInQuintic",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutQuintic(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInQuintic(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutInSine",
  ["t"],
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
  "{ :t |\n\t\t(t < 0.5).if {\n\t\t\teaseOutSine(2.0 * t) / 2.0\n\t\t} {\n\t\t\teaseInSine(2.0 * t - 1.0) / 2.0 + 0.5\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutQuadratic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _asterisk_2(_hyphenMinus_2(0.0, _t), _hyphenMinus_2(_t, 2.0));
  }, ["t"]),
  "{ :t |\n\t\t(0.0 - t) * (t - 2.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutQuartic",
  ["t"],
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
  "{ :t |\n\t\tt := t - 1.0;\n\t\t0.0 - (t * t * t * t - 1.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutQuintic",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    _t = _hyphenMinus_2(_t, 1.0);
    return _plusSign_2(
      _asterisk_2(_asterisk_2(_asterisk_2(_asterisk_2(_t, _t), _t), _t), _t),
      1.0,
    );
  }, ["t"]),
  "{ :t |\n\t\tt := t - 1.0;\n\t\tt * t * t * t * t + 1.0\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "EasingFunctions",
  "easeOutSine",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _sin_1(_solidus_2(_pi_1(_t), 2.0));
  }, ["t"]),
  "{ :t |\n\t\tsin(t.pi / 2.0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "EasingFunctions",
  "easingFunction",
  ["self"],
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
  "{ :self |\n\t\tself.caseOf([\n\t\t\t'InQuadratic' -> { easeInQuadratic/1 },\n\t\t\t'OutQuadratic' -> { easeOutQuadratic/1 },\n\t\t\t'InOutQuadratic' -> { easeInOutQuadratic/1 },\n\t\t\t'OutInQuadratic' -> { easeOutInQuadratic/1 },\n\t\t\t'InCubic' -> { easeInCubic/1 },\n\t\t\t'OutCubic' -> { easeOutCubic/1 },\n\t\t\t'InOutCubic' -> { easeInOutCubic/1 },\n\t\t\t'OutInCubic' -> { easeOutInCubic/1 },\n\t\t\t'InQuartic' -> { easeInQuartic/1 },\n\t\t\t'OutQuartic' -> { easeOutQuartic/1 },\n\t\t\t'InOutQuartic' -> { easeInOutQuartic/1 },\n\t\t\t'OutInQuartic' -> { easeOutInQuartic/1 },\n\t\t\t'InQuintic' -> { easeInQuintic/1 },\n\t\t\t'OutQuintic' -> { easeOutQuintic/1 },\n\t\t\t'InOutQuintic' -> { easeInOutQuintic/1 },\n\t\t\t'OutInQuintic' -> { easeOutInQuintic/1 },\n\t\t\t'InSine' -> { easeInSine/1 },\n\t\t\t'OutSine' -> { easeOutSine/1 },\n\t\t\t'InOutSine' -> { easeInOutSine/1 },\n\t\t\t'OutInSine' -> { easeOutInSine/1 },\n\t\t\t'InExponential' -> { easeInExponential/1 },\n\t\t\t'OutExponential' -> { easeOutExponential/1 },\n\t\t\t'InOutExponential' -> { easeInOutExponential/1 },\n\t\t\t'OutInExponential' -> { easeOutInExponential/1 },\n\t\t\t'InCircular' -> { easeInCircular/1 },\n\t\t\t'OutCircular' -> { easeOutCircular/1 },\n\t\t\t'InOutCircular' -> { easeInOutCircular/1 },\n\t\t\t'OutInCircular' -> { easeOutInCircular/1 },\n\t\t\t'InBounce' -> { easeInBounce(1.70158) },\n\t\t\t'OutBounce' -> { easeOutBounce(1.70158) },\n\t\t\t'InOutBounce' -> { easeInOutBounce(1.70158) },\n\t\t\t'OutInBounce' -> { easeOutInBounce(1.70158) },\n\t\t\t'InBack' -> {  easeInBack(1.70158) },\n\t\t\t'OutBack' -> { easeOutBack(1.70158) },\n\t\t\t'InOutBack' -> { easeInOutBack(1.70158) },\n\t\t\t'OutInBack' -> { easeOutInBack(1.70158) },\n\t\t\t'InElastic' -> { easeInElastic(1.0, 1.0) },\n\t\t\t'OutElastic' -> { easeOutElastic(1.0, 1.0) },\n\t\t\t'InOutElastic' -> { easeInOutElastic(1.0, 1.0) },\n\t\t\t'OutInElastic' -> { easeOutInElastic(1.0, 1.0) },\n\t\t\t'InArcTan' -> { easeInArcTan(15.0) },\n\t\t\t'OutArcTan' -> { easeOutArcTan(15.0) },\n\t\t\t'InOutArcTan' -> { easeInOutArcTan(15.0) }\n\t\t])\n\t}",
);
