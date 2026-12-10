_declareType_6(
  "LevyDistribution",
  false,
  "LevyDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
  null,
);
_declareMethodList_3(["LevyDistribution"], "LevyDistribution", [[
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBhID0gKHNpZ21hIC8gMi5waSkuc3FydDsKCQl7IDp4IHwKCQkJbGV0IGIgPSAoc2lnbWEgLyAoMiAqICh4IC0gbXUpKSkubmVnYXRlLmV4cDsKCQkJbGV0IGMgPSAoeCAtIG11KSBeICgzIC8gMik7CgkJCWEgKiAoYiAvIGMpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _a = _sqrt_1(_solidus_2(_sigma, _pi_1(2n)));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _b = _exp_1(
        _negate_1(_solidus_2(_sigma, _asterisk_2(2n, _hyphenMinus_2(_x, _mu)))),
      );
      let _c = _circumflexAccent_2(_hyphenMinus_2(_x, _mu), _solidus_2(3n, 2n));
      return _asterisk_2(_a, _solidus_2(_b, _c));
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBmLzEgPSBOb3JtYWxEaXN0cmlidXRpb24oMCwgMSkuaW52ZXJzZUNkZjsKCQl7CgkJCWxldCB1ID0gcm5nLm5leHRSYW5kb21GbG9hdCgwLCAxKTsKCQkJKHNpZ21hIC8gZigxIC0gKHUgLyAyKSkuc3F1YXJlKSArIG11CgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _f_1 = _inverseCdf_1(_NormalDistribution_2(0n, 1n));
    sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_3(_rng, 0n, 1n);
        return _plusSign_2(
          _solidus_2(
            _sigma,
            _square_1(_f_1(_hyphenMinus_2(1n, _solidus_2(_u, 2n)))),
          ),
          _mu,
        );
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float"], "LevyDistribution", [[
  ["LevyDistribution"],
  ["mu", "sigma"],
  "eyA6bXUgOnNpZ21hIHwKCQluZXdMZXZ5RGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG11LCBzaWdtYSkKCX0=",
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newLevyDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
]]);
