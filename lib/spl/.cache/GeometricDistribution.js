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
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(
            1n,
            _circumflexAccent_2(
              _hyphenMinus_2(1n, _p),
              _plusSign_2(1n, _floor_1(_x)),
            ),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJLTEgKyAoMSAvIHApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _plusSign_2(-1n, _solidus_2(1n, _p));
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJeyA6eCB8CgkJCWxldCBwID0gc2VsZi5wOwoJCQkoeCA+PSAwKS5pZiB7CgkJCQkoKDEgLSBwKSBeIHgpICogcAoJCQl9IHsKCQkJCTAKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return sl.annotateFunction(function (_x) {
      /* Statements */
      let _p = _p_1(_self);
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _asterisk_2(
            _circumflexAccent_2(_hyphenMinus_2(1n, _p), _x),
            _p,
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJewoJCQlsZXQgaSA9IDA7CgkJCXsKCQkJCXJuZy5uZXh0UmFuZG9tRmxvYXQoMCwgMSkgPD0gcAoJCQl9LndoaWxlRmFsc2UgewoJCQkJaSA6PSBpICsgMQoJCQl9OwoJCQlpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _p = _p_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _i = 0n;
        _whileFalse_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _nextRandomFloat_3(_rng, 0n, 1n),
              _p,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _i = _plusSign_2(_i, 1n);
          }, []),
        );
        return _i;
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["skewness"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDIgLSBwKSAvICgxIC0gcCkuc3FydAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(2n, _p), _sqrt_1(_hyphenMinus_2(1n, _p)));
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHAgPSBzZWxmLnA7CgkJKDEgLSBwKSAvIHAuc3F1YXJlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _p = _p_1(_self);
    return _solidus_2(_hyphenMinus_2(1n, _p), _square_1(_p));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "GeometricDistribution", [[
  ["GeometricDistribution"],
  ["p"],
  "eyA6cCB8CgkJbmV3R2VvbWV0cmljRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKHApCgl9",
  sl.annotateFunction(function (_p) {
    /* Statements */
    return _initializeSlots_2(_newGeometricDistribution_0(), _p);
  }, ["p"]),
]]);
