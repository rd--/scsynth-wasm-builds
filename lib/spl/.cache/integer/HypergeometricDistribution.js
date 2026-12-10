_declareType_6(
  "HypergeometricDistribution",
  false,
  "HypergeometricDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["n", "s", "t"],
  null,
);
_declareMethodList_3(
  ["HypergeometricDistribution"],
  "HypergeometricDistribution",
  [[
    ["maximum", "max"],
    ["self"],
    "eyA6c2VsZiB8CgkJbWluKHNlbGYucywgc2VsZi5uKQoJfQ==",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _min_2(_s_1(_self), _n_1(_self));
    }, ["self"]),
  ], [
    ["minimum", "min"],
    ["self"],
    "eyA6c2VsZiB8CgkJc2VsZi5uICsgc2VsZi5zIC0gc2VsZi50Cgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      return _hyphenMinus_2(_plusSign_2(_n_1(_self), _s_1(_self)), _t_1(_self));
    }, ["self"]),
  ], [
    ["pdf"],
    ["self"],
    "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLm47CgkJbGV0IHMgPSBzZWxmLnM7CgkJbGV0IHQgPSBzZWxmLnQ7CgkJeyA6eCB8CgkJCSh4ID4gbikuaWYgewoJCQkJMEwKCQkJfSB7CgkJCQliaW5vbWlhbChzLCB4KQoJCQkJKiBiaW5vbWlhbCh0IC0gcywgbiAtIHgpCgkJCQkvIGJpbm9taWFsKHQsIG4pCgkJCX0KCQl9Cgl9",
    sl.annotateFunction(function (_self) {
      /* Statements */
      let _n = _n_1(_self);
      let _s = _s_1(_self);
      let _t = _t_1(_self);
      return sl.annotateFunction(function (_x) {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_x, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _binomial_2(_s, _x),
                _binomial_2(_hyphenMinus_2(_t, _s), _hyphenMinus_2(_n, _x)),
              ),
              _binomial_2(_t, _n),
            );
          }, []),
        );
      }, ["x"]);
    }, ["self"]),
  ], [
    ["randomVariate"],
    ["self", "rng", "shape"],
    "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJewoJCQlsZXQgbiA9IHNlbGYubjsKCQkJbGV0IHMgPSBzZWxmLnM7CgkJCWxldCB0ID0gc2VsZi50OwoJCQlsZXQgeCA9IDBMOwoJCQl7CgkJCQlsZXQgcCA9IHMgLyB0OwoJCQkJbGV0IHUgPSBybmcubmV4dFJhbmRvbUZsb2F0OwoJCQkJKHUgPCBwKS5pZlRydWUgewoJCQkJCXggOj0geCArIDFMOwoJCQkJCXMgOj0gcyAtIDFMCgkJCQl9OwoJCQkJcCA6PSBwIC0gMUw7CgkJCQluIDo9IG4gLSAxTAoJCQl9LmRvV2hpbGVUcnVlIHsKCQkJCW4gPiAwTAoJCQl9OwoJCQl4CgkJfSAhIHNoYXBlCgl9",
    sl.annotateFunction(function (_self, _rng, _shape) {
      /* Statements */
      return _exclamationMark_2(
        sl.annotateFunction(function () {
          /* Statements */
          let _n = _n_1(_self);
          let _s = _s_1(_self);
          let _t = _t_1(_self);
          let _x = 0n;
          _doWhileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              let _p = _solidus_2(_s, _t);
              let _u = _nextRandomFloat_1(_rng);
              _ifTrue_2(
                _lessThanSign_2(_u, _p),
                sl.annotateFunction(function () {
                  /* Statements */
                  _x = _plusSign_2(_x, 1n);
                  return _s = _hyphenMinus_2(_s, 1n);
                }, []),
              );
              _p = _hyphenMinus_2(_p, 1n);
              return _n = _hyphenMinus_2(_n, 1n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _greaterThanSign_2(_n, 0n);
            }, []),
          );
          return _x;
        }, []),
        _shape,
      );
    }, ["self", "rng", "shape"]),
  ]],
);
_declareMethodList_3(["Integer", "Symbol"], "HypergeometricDistribution", [[
  ["HypergeometricDistribution"],
  ["n", "s", "t"],
  "eyA6biA6cyA6dCB8CgkJbmV3SHlwZXJnZW9tZXRyaWNEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobiwgcywgdCkKCX0=",
  sl.annotateFunction(function (_n, _s, _t) {
    /* Statements */
    return _initializeSlots_4(_newHypergeometricDistribution_0(), _n, _s, _t);
  }, ["n", "s", "t"]),
]]);
