sl.addType(
  false,
  "DirichletDistribution",
  "DirichletDistribution",
  ["@Object"],
  ["alpha"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DirichletDistribution",
);

sl.addMethodToExistingType(
  "DirichletDistribution",
  "DirichletDistribution",
  "betaDistributions",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _k = _hyphenMinus_2(_size_1(_alpha), 1n);
    let _r = _List_2(_k, _last_1(_alpha));
    _downToDo_3(
      _hyphenMinus_2(_k, 1n),
      1n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _putInPlace_3(
          _r,
          _i,
          _plusSign_2(
            _at_2(_r, _plusSign_2(_i, 1n)),
            _at_2(_alpha, _plusSign_2(_i, 1n)),
          ),
        );
      }, ["i"]),
    );
    return _collect_2(
      _to_2(1n, _k),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _BetaDistribution_2(_at_2(_alpha, _i), _at_2(_r, _i));
      }, ["i"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet k = alpha.size - 1L;\n\t\tlet r = List(k, alpha.last);\n\t\t(k - 1L).downToDo(1L) { :i |\n\t\t\tr[i] := r[i + 1L] + alpha[i + 1L]\n\t\t};\n\t\t1L.to(k).collect { :i |\n\t\t\tBetaDistribution(alpha[i], r[i])\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "DirichletDistribution",
  "DirichletDistribution",
  "pdf",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alpha = _alpha_1(_self);
    let _k = _size_1(_alpha);
    let _b = _solidus_2(_product_1(_gamma_1(_alpha)), _gamma_1(_sum_1(_alpha)));
    return sl.annotateFunction(function (_x) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_sum_1(_x), 1.0),
        sl.annotateFunction(function () {
          /* Statements */
          return 0.0;
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _solidus_2(
            _asterisk_2(
              _product_1(
                _collect_2(
                  _to_2(1n, _hyphenMinus_2(_k, 1n)),
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    return _circumflexAccent_2(
                      _at_2(_x, _i),
                      _hyphenMinus_2(_at_2(_alpha, _i), 1.0),
                    );
                  }, ["i"]),
                ),
              ),
              _circumflexAccent_2(
                _hyphenMinus_2(1.0, _sum_1(_x)),
                _hyphenMinus_2(_at_2(_alpha, _k), 1.0),
              ),
            ),
            _b,
          );
        }, []),
      );
    }, ["x"]);
  }, ["self"]),
  "{ :self |\n\t\tlet alpha = self.alpha;\n\t\tlet k = alpha.size;\n\t\tlet b = alpha.gamma.product / alpha.sum.gamma;\n\t\t{ :x |\n\t\t\t(x.sum > 1.0).if {\n\t\t\t\t0.0\n\t\t\t} {\n\t\t\t\t1L.to(k - 1L).collect { :i |\n\t\t\t\t\tx[i] ^ (alpha[i] - 1.0)\n\t\t\t\t}.product * ((1.0 - x.sum) ^ (alpha[k] - 1.0)) / b\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "DirichletDistribution",
  "DirichletDistribution",
  "randomVariate",
  ["self", "r", "shape"],
  sl.annotateFunction(function (_self, _r, _shape) {
    /* Statements */
    let _b = _betaDistributions_1(_self);
    let _k = _size_1(_b);
    return _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        let _s = _List_2(_k, 0n);
        let _z = 1.0;
        _toDo_3(
          1n,
          _k,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _x = _randomVariate_3(_at_2(_b, _i), _r, []);
            _putInPlace_3(_s, _i, _asterisk_2(_z, _x));
            return _z = _asterisk_2(_z, _hyphenMinus_2(1.0, _x));
          }, ["i"]),
        );
        _putInPlace_3(_s, _k, _z);
        return _s;
      }, []),
      _shape,
    );
  }, ["self", "r", "shape"]),
  "{ :self :r :shape |\n\t\tlet b = self.betaDistributions;\n\t\tlet k = b.size;\n\t\t{\n\t\t\tlet s = List(k, 0);\n\t\t\tlet z = 1.0;\n\t\t\t1L.toDo(k) { :i |\n\t\t\t\tlet x = b[i].randomVariate(r, []);\n\t\t\t\ts[i] := z * x;\n\t\t\t\tz := z * (1.0 - x)\n\t\t\t};\n\t\t\ts[k] := z;\n\t\t\ts\n\t\t} ! shape\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DirichletDistribution",
  "DirichletDistribution",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newDirichletDistribution_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewDirichletDistribution().initializeSlots(self)\n\t}",
);
