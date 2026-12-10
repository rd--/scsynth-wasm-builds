_declareMethodList_3(["@RandomNumberGenerator"], "CauchyDistribution", [[
  ["cauchyDistribution"],
  ["self", "x0", "gamma"],
  "eyA6c2VsZiA6eDAgOmdhbW1hIHwKCQlsZXQgdSA9IHNlbGYubmV4dFJhbmRvbUZsb2F0OwoJCXgwICsgKGdhbW1hICogKHUgLSAwLjUpLnBpLnRhbikKCX0=",
  sl.annotateFunction(function (_self, _x0, _gamma) {
    /* Statements */
    let _u = _nextRandomFloat_1(_self);
    return _plusSign_2(
      _x0,
      _asterisk_2(_gamma, _tan_1(_pi_1(_hyphenMinus_2(_u, 0.5)))),
    );
  }, ["self", "x0", "gamma"]),
]]);
_declareType_6(
  "CauchyDistribution",
  false,
  "CauchyDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["x0", "gamma"],
  null,
);
_declareMethodList_3(["CauchyDistribution"], "CauchyDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHgwID0gc2VsZi54MDsKCQlsZXQgZ2FtbWEgPSBzZWxmLmdhbW1hOwoJCXsgOnggfAoJCQkoMSAvIDEucGkpICogKCh4IC0geDApIC8gZ2FtbWEpLmFyY1RhbiArIDAuNQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x0 = _x0_1(_self);
    let _gamma = _gamma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _plusSign_2(
        _asterisk_2(
          _solidus_2(1n, _pi_1(1n)),
          _arcTan_1(_solidus_2(_hyphenMinus_2(_x, _x0), _gamma)),
        ),
        0.5,
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["entropy"],
  ["self"],
  "eyA6c2VsZiB8CgkJKDQucGkgKiBzZWxmLmdhbW1hKS5sb2cKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _log_1(_asterisk_2(_pi_1(4n), _gamma_1(_self)));
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignQ2F1Y2h5RGlzdHJpYnV0aW9uPj5tZWFuOiB1bmRlZmluZWQnKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "CauchyDistribution>>mean: undefined");
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi54MAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _x0_1(_self);
  }, ["self"]),
], [
  ["mode"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi54MAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _x0_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHgwID0gc2VsZi54MDsKCQlsZXQgZ2FtbWEgPSBzZWxmLmdhbW1hOwoJCXsgOnggfAoJCQkxIC8gKGdhbW1hLnBpICogKDEgKyAoKHggLSB4MCkgLyBnYW1tYSkuc3F1YXJlKSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x0 = _x0_1(_self);
    let _gamma = _gamma_1(_self);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _solidus_2(
        1n,
        _asterisk_2(
          _pi_1(_gamma),
          _plusSign_2(
            1n,
            _square_1(_solidus_2(_hyphenMinus_2(_x, _x0), _gamma)),
          ),
        ),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["quantileFunction"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHgwID0gc2VsZi54MDsKCQlsZXQgZ2FtbWEgPSBzZWxmLmdhbW1hOwoJCXsgOnAgfAoJCQl4MCArIChnYW1tYSAqIChwIC0gMC41KS5waS50YW4pCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _x0 = _x0_1(_self);
    let _gamma = _gamma_1(_self);
    return sl.annotateFunction(function (_p) {
      /* Statements */
      return _plusSign_2(
        _x0,
        _asterisk_2(_gamma, _tan_1(_pi_1(_hyphenMinus_2(_p, 0.5)))),
      );
    }, ["p"]);
  }, ["self"]),
], [
  ["randomVariate"],
  ["self", "rng", "shape"],
  "eyA6c2VsZiA6cm5nIDpzaGFwZSB8CgkJbGV0IHgwID0gc2VsZi54MDsKCQlsZXQgZ2FtbWEgPSBzZWxmLmdhbW1hOwoJCXsKCQkJcm5nLmNhdWNoeURpc3RyaWJ1dGlvbih4MCwgZ2FtbWEpCgkJfSAhIHNoYXBlCgl9",
  sl.annotateFunction(function (_self, _rng, _shape) {
    /* Statements */
    let _x0 = _x0_1(_self);
    let _gamma = _gamma_1(_self);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _cauchyDistribution_3(_rng, _x0, _gamma);
      }, []),
      _shape,
    );
  }, ["self", "rng", "shape"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lcnJvcignQ2F1Y2h5RGlzdHJpYnV0aW9uPj52YXJpYW5jZTogdW5kZWZpbmVkJykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _error_2(_self, "CauchyDistribution>>variance: undefined");
  }, ["self"]),
]]);
_declareMethodList_3(["Float", "Symbol"], "CauchyDistribution", [[
  ["CauchyDistribution"],
  ["x0", "gamma"],
  "eyA6eDAgOmdhbW1hIHwKCQluZXdDYXVjaHlEaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMoeDAsIGdhbW1hKQoJfQ==",
  sl.annotateFunction(function (_x0, _gamma) {
    /* Statements */
    return _initializeSlots_3(_newCauchyDistribution_0(), _x0, _gamma);
  }, ["x0", "gamma"]),
]]);
