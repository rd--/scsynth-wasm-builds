_declareType_6(
  "SechDistribution",
  false,
  "SechDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["mu", "sigma"],
  null,
);
_declareMethodList_3(["SechDistribution"], "SechDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCXsgOnggfAoJCQkoKCh4IC0gbXUpLnBpIC8gKDIgKiBzaWdtYSkpLmV4cC5hcmNUYW4gKiAyKSAvIDEucGkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _asterisk_2(
          _arcTan_1(
            _exp_1(
              _solidus_2(
                _pi_1(_hyphenMinus_2(_x, _mu)),
                _asterisk_2(2n, _sigma),
              ),
            ),
          ),
          2n,
        ),
        _pi_1(1n),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tdQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mu_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG11ID0gc2VsZi5tdTsKCQlsZXQgc2lnbWEgPSBzZWxmLnNpZ21hOwoJCWxldCBwID0gMiAqIHNpZ21hOwoJCXsgOnggfAoJCQkoKHggLSBtdSkucGkgLyBwKS5zZWNoIC8gcAoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _mu = _mu_1(_self);
    let _sigma = _sigma_1(_self);
    let _p = _asterisk_2(2n, _sigma);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        _sech_1(_solidus_2(_pi_1(_hyphenMinus_2(_x, _mu)), _p)),
        _p,
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zaWdtYS5zcXVhcmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _square_1(_sigma_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "SechDistribution", [[
  ["SechDistribution"],
  ["mu", "sigma"],
  "eyA6bXUgOnNpZ21hIHwKCQluZXdTZWNoRGlzdHJpYnV0aW9uKCkuaW5pdGlhbGl6ZVNsb3RzKG11LCBzaWdtYSkKCX0=",
  sl.annotateFunction(function (_mu, _sigma) {
    /* Statements */
    return _initializeSlots_3(_newSechDistribution_0(), _mu, _sigma);
  }, ["mu", "sigma"]),
]]);
