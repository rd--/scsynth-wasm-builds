_declareMethodList_3(["@RandomNumberGenerator"], "ParetoDistribution", [[
  ["paretoDistribution"],
  ["self", "k", "alpha"],
  "eyA6c2VsZiA6ayA6YWxwaGEgfAoJCWxldCBlID0gLTEgLyBhbHBoYTsKCQlsZXQgdSA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCWsgKiAodSBeIGUpCgl9",
  sl.annotateFunction(function (_self, _k, _alpha) {
    /* Statements */
    let _e = _solidus_2(-1n, _alpha);
    let _u = _nextRandomFloat_1(_self);
    return _asterisk_2(_k, _circumflexAccent_2(_u, _e));
  }, ["self", "k", "alpha"]),
]]);
_declareType_6(
  "ParetoDistribution",
  false,
  "ParetoDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["k", "alpha"],
  null,
);
_declareMethodList_3(["ParetoDistribution"], "ParetoDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLms7CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQl7IDp4IHwKCQkJMSAtICgoayAvIHgpIF4gYWxwaGEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _k_1(_self);
    let _alpha = _alpha_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _hyphenMinus_2(
        1n,
        _circumflexAccent_2(_solidus_2(_k, _x), _alpha),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBrID0gc2VsZi5rOwoJCQlsZXQgYWxwaGEgPSBzZWxmLmFscGhhOwoJCQkoYWxwaGEgKiAoayBeIGFscGhhKSkgLyAoeCBeIChhbHBoYSArIDEpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _k = _k_1(_self);
      let _alpha = _alpha_1(_self);
      return _solidus_2(
        _asterisk_2(_alpha, _circumflexAccent_2(_k, _alpha)),
        _circumflexAccent_2(_x, _plusSign_2(_alpha, 1n)),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IGsgPSBzZWxmLms7CgkJbGV0IGFscGhhID0gc2VsZi5hbHBoYTsKCQlsZXQgZSA9IC0xIC8gYWxwaGE7CgkJewoJCQlsZXQgdSA9IHJuZy5uZXh0UmFuZG9tRmxvYXQ7CgkJCWsgKiAodSBeIGUpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _k = _k_1(_self);
    let _alpha = _alpha_1(_self);
    let _e = _solidus_2(-1n, _alpha);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _u = _nextRandomFloat_1(_rng);
        return _asterisk_2(_k, _circumflexAccent_2(_u, _e));
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "ParetoDistribution", [[
  ["ParetoDistribution"],
  ["k", "alpha"],
  "eyA6ayA6YWxwaGEgfAoJCW5ld1BhcmV0b0Rpc3RyaWJ1dGlvbigpLmluaXRpYWxpemVTbG90cyhrLCBhbHBoYSkKCX0=",
  sl.annotateFunction(function (_k, _alpha) {
    /* Statements */
    return _initializeSlots_3(_newParetoDistribution_0(), _k, _alpha);
  }, ["k", "alpha"]),
]]);
