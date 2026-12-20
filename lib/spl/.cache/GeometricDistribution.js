_declareType_6(
  "GeometricDistribution",
  false,
  "GeometricDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["p"],
  null,
);
_declareMethodList_3(["GeometricDistribution"], "GeometricDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJeyA6eCB8CgkJCSh4ID49IDApLmlmIHsKCQkJCTEgLSAoKDEgLSBwKSBeICgxICsgeC5mbG9vcikpCgkJCX0gewoJCQkJMAoJCQl9CgkJfQoJfQ==",
  function (_self) {
    let _p = _p_1(_self);
    return function (_x) {
      return _if_3(_greaterThanSignEqualsSign_2(_x, 0n), function () {
        return _hyphenMinus_2(
          1n,
          _circumflexAccent_2(
            _hyphenMinus_2(1n, _p),
            _plusSign_2(1n, _floor_1(_x)),
          ),
        );
      }, function () {
        return 0n;
      });
    };
  },
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJLTEgKyAoMSAvIHApCgl9",
  function (_self) {
    let _p = _p_1(_self);
    return _plusSign_2(-1n, _solidus_2(1n, _p));
  },
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBwID0gc2VsZi5wOwoJCQkoeCA+PSAwKS5pZiB7CgkJCQkoKDEgLSBwKSBeIHgpICogcAoJCQl9IHsKCQkJCTAKCQkJfQoJCX0KCX0=",
  function (_self) {
    return function (_x) {
      let _p = _p_1(_self);
      return _if_3(_greaterThanSignEqualsSign_2(_x, 0n), function () {
        return _asterisk_2(_circumflexAccent_2(_hyphenMinus_2(1n, _p), _x), _p);
      }, function () {
        return 0n;
      });
    };
  },
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJewoJCQlsZXQgaSA9IDA7CgkJCXsKCQkJCXJuZy5uZXh0UmFuZG9tRmxvYXQoMCwgMSkgPD0gcAoJCQl9LndoaWxlRmFsc2UgewoJCQkJaSA6PSBpICsgMQoJCQl9OwoJCQlpCgkJfSAhIHNoYXBlCgl9",
  function (_self, _rng, _shape) {
    let _p = _p_1(_self);
    return _exclamationMark_2(function () {
      let _i = 0n;
      _whileFalse_2(function () {
        return _lessThanSignEqualsSign_2(_nextRandomFloat_3(_rng, 0n, 1n), _p);
      }, function () {
        return _i = _plusSign_2(_i, 1n);
      });
      return _i;
    }, _shape);
  },
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDIgLSBwKSAvICgxIC0gcCkuc3FydAoJfQ==",
  function (_self) {
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(2n, _p), _sqrt_1(_hyphenMinus_2(1n, _p)));
  },
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDEgLSBwKSAvIHAuc3F1YXJlCgl9",
  function (_self) {
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(1n, _p), _square_1(_p));
  },
]]);
_declareMethodList_3(["Float", "Symbol"], "GeometricDistribution", [[
  ["GeometricDistribution"],
  ["p"],
  "eyA6cCB8CgkJbmV3R2VvbWV0cmljRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKHApCgl9",
  function (_p) {
    return _initializeSlots_2(_newGeometricDistribution_0(), _p);
  },
]]);
