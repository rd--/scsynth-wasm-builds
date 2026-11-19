sl.extendTypeOrTraitWithMethod(
  "Float",
  "BipolarCoordinates",
  "fromBipolarCoordinates",
  ["a", "v"],
  sl.annotateFunction(function (_a, _v) {
    /* Statements */
    return _if_3(
      _isVector_1(_v),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_v, 2n);
        let _sigma = _at_2(__SplVar1, 1n);
        let _tau = _at_2(__SplVar1, 2n);
        let _x = _asterisk_2(
          _a,
          _solidus_2(
            _sinh_1(_tau),
            _hyphenMinus_2(_cosh_1(_tau), _cos_1(_sigma)),
          ),
        );
        let _y = _asterisk_2(
          _a,
          _solidus_2(
            _sin_1(_sigma),
            _hyphenMinus_2(_cosh_1(_tau), _cos_1(_sigma)),
          ),
        );
        return [_x, _y];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _v,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _fromBipolarCoordinates_2(_a, _each);
          }, ["each"]),
        );
      }, []),
    );
  }, ["a", "v"]),
  "{ :a :v |\n\t\tv.isVector.if {\n\t\t\tlet [sigma, tau] = v;\n\t\t\tlet x = a * (tau.sinh / (tau.cosh - sigma.cos));\n\t\t\tlet y = a * (sigma.sin / (tau.cosh - sigma.cos));\n\t\t\t[x, y]\n\t\t} {\n\t\t\tv.collect { :each |\n\t\t\t\tfromBipolarCoordinates(a, each)\n\t\t\t}\n\t\t}\n\t}",
);
