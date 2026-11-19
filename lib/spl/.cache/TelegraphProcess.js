sl.addType(
  false,
  "TelegraphProcess",
  "TelegraphProcess",
  ["@Object"],
  ["mu"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "TelegraphProcess",
);

sl.addMethodToExistingType(
  "TelegraphProcess",
  "TelegraphProcess",
  "randomFunction",
  ["self", "r", "t", "n"],
  sl.annotateFunction(function (_self, _r, _t, _n) {
    /* Statements */
    let _mu = _mu_1(_self);
    let __SplVar1 = _assertIsOfSize_2(_t, 3n);
    let _tMin = _at_2(__SplVar1, 1n);
    let _tMax = _at_2(__SplVar1, 2n);
    let _dt = _at_2(__SplVar1, 3n);
    let _ts = _listThenTo_3(_tMin, _plusSign_2(_tMin, _dt), _tMax);
    let _k = _size_1(_ts);
    return _TemporalData_1(_exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _a = 1n;
        let _e = _exponentialDistribution_2(_r, _mu);
        return _transpose_1([
          _ts,
          _collect_2(
            _ts,
            sl.annotateFunction(function (_t) {
              /* Statements */
              _ifTrue_2(
                _greaterThanSignEqualsSign_2(_t, _e),
                sl.annotateFunction(function () {
                  /* Statements */
                  _a = _negate_1(_a);
                  return _e = _plusSign_2(
                    _e,
                    _exponentialDistribution_2(_r, _mu),
                  );
                }, []),
              );
              return _a;
            }, ["t"]),
          ),
        ]);
      }, []),
      _n,
    ));
  }, ["self", "r", "t", "n"]),
  "{ :self :r :t :n |\n\t\tlet mu = self.mu;\n\t\tlet [tMin, tMax, dt] = t;\n\t\tlet ts = [tMin, tMin + dt .. tMax];\n\t\tlet k = ts.size;\n\t\tTemporalData(\n\t\t\t{\n\t\t\t\tlet a = 1;\n\t\t\t\tlet e = r.exponentialDistribution(mu);\n\t\t\t\t[\n\t\t\t\t\tts,\n\t\t\t\t\tts.collect { :t |\n\t\t\t\t\t\t(t >= e).ifTrue {\n\t\t\t\t\t\t\ta := a.negate;\n\t\t\t\t\t\t\te := e + r.exponentialDistribution(mu)\n\t\t\t\t\t\t};\n\t\t\t\t\t\ta\n\t\t\t\t\t}\n\t\t\t\t].transpose\n\t\t\t} ! n\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "TelegraphProcess",
  "TelegraphProcess",
  ["mu"],
  sl.annotateFunction(function (_mu) {
    /* Statements */
    return _initializeSlots_2(_newTelegraphProcess_0(), _mu);
  }, ["mu"]),
  "{ :mu |\n\t\tnewTelegraphProcess().initializeSlots(mu)\n\t}",
);
