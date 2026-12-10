_declareMethodList_3(["@RandomNumberGenerator"], "BernoulliDistribution", [[
  ["bernoulliDistribution"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJKHNlbGYubmV4dFJhbmRvbUZsb2F0IDwgcCkuYm9vbGUKCX0=",
  sl.annotateFunction(function (_self, _p) {
    /* Statements */
    return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_self), _p));
  }, ["self", "p"]),
]]);
_declareType_6(
  "BernoulliDistribution",
  false,
  "BernoulliDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["p"],
  null,
);
_declareMethodList_3(["BernoulliDistribution"], "BernoulliDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCSh4IDwgMCkuaWYgewoJCQkJMAoJCQl9IHsKCQkJCSh4IDwgMSkuaWYgewoJCQkJCTEgLSBzZWxmLnAKCQkJCX0gewoJCQkJCTEKCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _lessThanSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _hyphenMinus_2(1n, _p_1(_self));
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 1n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHYgPSAoMSAtIHApICogcDsKCQkzICsgKCgxIC0gKDYgKiB2KSkgLyB2KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _plusSign_2(
      3n,
      _solidus_2(_hyphenMinus_2(1n, _asterisk_2(6n, _v)), _v),
    );
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _p_1(_self);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucCA+IDAuNSkuaWYgewoJCQkxCgkJfSB7CgkJCTAKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _greaterThanSign_2(_p_1(_self), 0.5),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return 0n;
      }, []),
    );
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBwID0gc2VsZi5wOwoJCQkoeCA9IDApLmlmIHsKCQkJCTEgLSBwCgkJCX0gewoJCQkJKHggPSAxKS5pZiB7CgkJCQkJcAoJCQkJfSB7CgkJCQkJMAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _p = _p_1(_self);
      return _if_3(
        _equalsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(1n, _p);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _equalsSign_2(_x, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return _p;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJewoJCQkocm5nLm5leHRSYW5kb21GbG9hdCA8IHApLmJvb2xlCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _p = _p_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_rng), _p));
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHYgPSAoMSAtIHApICogcDsKCQkoMSAtICgyICogcCkpIC8gdi5zcXJ0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _solidus_2(_hyphenMinus_2(1n, _asterisk_2(2n, _p)), _sqrt_1(_v));
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDEgLSBwKSAqIHAKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _asterisk_2(_hyphenMinus_2(1n, _p), _p);
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Fraction", "Symbol"], "BernoulliDistribution", [
  [
    ["BernoulliDistribution"],
    ["p"],
    "eyA6cCB8CgkJbmV3QmVybm91bGxpRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKHApCgl9",
    sl.annotateFunction(function (_p) {
      /* Statements */
      return _initializeSlots_2(_newBernoulliDistribution_0(), _p);
    }, ["p"]),
  ],
]);
