_declareType_6(
  "ArcSinDistribution",
  false,
  "ArcSinDistribution",
  ["@Object", "@Equal", "@ProbabilityDistribution"],
  ["minMax"],
  null,
);
_declareMethodList_3(["ArcSinDistribution"], "ArcSinDistribution", [[
  ["cdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4TWluLCB4TWF4XSA9IHNlbGYubWluTWF4OwoJCWxldCBwID0gMiAvIDEucGk7CgkJeyA6eCB8CgkJCSh4ID49IHhNYXgpLmlmIHsKCQkJCTEKCQkJfSB7CgkJCQkoeCA8PSB4TWluKS5pZiB7CgkJCQkJMAoJCQkJfSB7CgkJCQkJcCAqICgoeCAtIHhNaW4pIC8gKHhNYXggLSB4TWluKSkuc3FydC5hcmNTaW4KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _xMin = _at_2(__SplVar1, 1n);
    let _xMax = _at_2(__SplVar1, 2n);
    let _p = _solidus_2(2n, _pi_1(1n));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSignEqualsSign_2(_x, _xMax),
        sl.annotateFunction(function () {
          /* Statements */
          return 1n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _lessThanSignEqualsSign_2(_x, _xMin),
            sl.annotateFunction(function () {
              /* Statements */
              return 0n;
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _asterisk_2(
                _p,
                _arcSin_1(
                  _sqrt_1(
                    _solidus_2(
                      _hyphenMinus_2(_x, _xMin),
                      _hyphenMinus_2(_xMax, _xMin),
                    ),
                  ),
                ),
              );
            }, []),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["entropy"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4TWluLCB4TWF4XSA9IHNlbGYubWluTWF4OwoJCSgoeE1heCAtIHhNaW4pIC8gNCkucGkgLmxvZwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _xMin = _at_2(__SplVar2, 1n);
    let _xMax = _at_2(__SplVar2, 2n);
    return _log_1(_pi_1(_solidus_2(_hyphenMinus_2(_xMax, _xMin), 4n)));
  }, ["self"]),
], [
  ["mean"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4TWluLCB4TWF4XSA9IHNlbGYubWluTWF4OwoJCSh4TWluICsgeE1heCkgLyAyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _xMin = _at_2(__SplVar3, 1n);
    let _xMax = _at_2(__SplVar3, 2n);
    return _solidus_2(_plusSign_2(_xMin, _xMax), 2n);
  }, ["self"]),
], [
  ["median"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5tZWFuCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _mean_1(_self);
  }, ["self"]),
], [
  ["pdf"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4TWluLCB4TWF4XSA9IHNlbGYubWluTWF4OwoJCXsgOnggfAoJCQkoeCA8IHhNaW4gfCB7IHggPiB4TWF4IH0pLmlmIHsKCQkJCTAKCQkJfSB7CgkJCQkxIC8gKCh4TWF4IC0geCkgKiAoeCAtIHhNaW4pKS5zcXJ0LnBpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _xMin = _at_2(__SplVar4, 1n);
    let _xMax = _at_2(__SplVar4, 2n);
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _verticalLine_2(
          _lessThanSign_2(_x, _xMin),
          sl.annotateFunction(function () {
            /* Statements */
            return _greaterThanSign_2(_x, _xMax);
          }, []),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return 0n;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            1n,
            _pi_1(
              _sqrt_1(
                _asterisk_2(
                  _hyphenMinus_2(_xMax, _x),
                  _hyphenMinus_2(_x, _xMin),
                ),
              ),
            ),
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
], [
  ["skewness"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQkwCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return 0n;
  }, ["unused"]),
], [
  ["variance"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFt4TWluLCB4TWF4XSA9IHNlbGYubWluTWF4OwoJCSh4TWF4IC0geE1pbikuc3F1YXJlIC8gOAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar5 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _xMin = _at_2(__SplVar5, 1n);
    let _xMax = _at_2(__SplVar5, 2n);
    return _solidus_2(_square_1(_hyphenMinus_2(_xMax, _xMin)), 8n);
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "ArcSinDistribution", [[
  ["ArcSinDistribution"],
  ["minMax"],
  "eyA6bWluTWF4IHwKCQluZXdBcmNTaW5EaXN0cmlidXRpb24oKS5pbml0aWFsaXplU2xvdHMobWluTWF4KQoJfQ==",
  sl.annotateFunction(function (_minMax) {
    /* Statements */
    return _initializeSlots_2(_newArcSinDistribution_0(), _minMax);
  }, ["minMax"]),
]]);
