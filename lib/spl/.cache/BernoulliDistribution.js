_declareMethodList_3(["@RandomNumberGenerator"], "BernoulliDistribution", [[
  ["bernoulliDistribution"],
  ["self", "p"],
  "eyA6c2VsZiA6cCB8CgkJKHNlbGYubmV4dFJhbmRvbUZsb2F0IDwgcCkuYm9vbGUKCX0=",
  function (_self, _p) {
    return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_self), _p));
  },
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
  function (_self) {
    return function (_x) {
      return _if_3(_lessThanSign_2(_x, 0n), function () {
        return 0n;
      }, function () {
        return _if_3(_lessThanSign_2(_x, 1n), function () {
          return _hyphenMinus_2(1n, _p_1(_self));
        }, function () {
          return 1n;
        });
      });
    };
  },
], [
  ["kurtosis"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHYgPSAoMSAtIHApICogcDsKCQkzICsgKCgxIC0gKDYgKiB2KSkgLyB2KQoJfQ==",
  function (_self) {
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _plusSign_2(
      3n,
      _solidus_2(_hyphenMinus_2(1n, _asterisk_2(6n, _v)), _v),
    );
  },
], [["mean"], ["self"], "eyA6c2VsZiB8CgkJc2VsZi5wCgl9", function (_self) {
  return _p_1(_self);
}], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYucCA+IDAuNSkuaWYgewoJCQkxCgkJfSB7CgkJCTAKCQl9Cgl9",
  function (_self) {
    return _if_3(_greaterThanSign_2(_p_1(_self), 0.5), function () {
      return 1n;
    }, function () {
      return 0n;
    });
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBwID0gc2VsZi5wOwoJCQkoeCA9IDApLmlmIHsKCQkJCTEgLSBwCgkJCX0gewoJCQkJKHggPSAxKS5pZiB7CgkJCQkJcAoJCQkJfSB7CgkJCQkJMAoJCQkJfQoJCQl9CgkJfQoJfQ==",
  function (_self) {
    return function (_x) {
      let _p = _p_1(_self);
      return _if_3(_equalsSign_2(_x, 0n), function () {
        return _hyphenMinus_2(1n, _p);
      }, function () {
        return _if_3(_equalsSign_2(_x, 1n), function () {
          return _p;
        }, function () {
          return 0n;
        });
      });
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJewoJCQkocm5nLm5leHRSYW5kb21GbG9hdCA8IHApLmJvb2xlCgkJfSAhIHNoYXBlCgl9",
  function (_self, _rng, _shape) {
    let _p = _p_1(_self);
    return _exclamationMark_2(function () {
      return _boole_1(_lessThanSign_2(_nextRandomFloat_1(_rng), _p));
    }, _shape);
  },
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJbGV0IHYgPSAoMSAtIHApICogcDsKCQkoMSAtICgyICogcCkpIC8gdi5zcXJ0Cgl9",
  function (_self) {
    let _p = _p_1(_self);
    let _v = _asterisk_2(_hyphenMinus_2(1n, _p), _p);
    return _solidus_2(_hyphenMinus_2(1n, _asterisk_2(2n, _p)), _sqrt_1(_v));
  },
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDEgLSBwKSAqIHAKCX0=",
  function (_self) {
    let _p = _p_1(_self);
    return _asterisk_2(_hyphenMinus_2(1n, _p), _p);
  },
]]);
_declareMethodList_3(["Float", "Fraction", "Symbol"], "BernoulliDistribution", [
  [
    ["BernoulliDistribution"],
    ["p"],
    "eyA6cCB8CgkJbmV3QmVybm91bGxpRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKHApCgl9",
    function (_p) {
      return _initializeSlots_2(_newBernoulliDistribution_0(), _p);
    },
  ],
]);
