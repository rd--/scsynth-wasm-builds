sl.extendTypeOrTraitWithMethod(
  "List",
  "Siteswap",
  "isSiteswap",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    return _ampersand_2(
      _allSatisfy_2(_t, _isNonNegativeInteger_1),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_t);
        return _isDuplicateFree_1(
          _collect_2(
            _to_2(1n, _n),
            sl.annotateFunction(function (_i) {
              /* Statements */
              return _percentSign_2(_plusSign_2(_i, _at_2(_t, _i)), _n);
            }, ["i"]),
          ),
        );
      }, []),
    );
  }, ["t"]),
  "{ :t |\n\t\tt.allSatisfy(isNonNegativeInteger/1) & {\n\t\t\tlet n = t.size;\n\t\t\t1L.to(n).collect { :i |\n\t\t\t\t(i + t[i]) % n\n\t\t\t}.isDuplicateFree\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Siteswap",
  "siteswapState",
  ["t"],
  sl.annotateFunction(function (_t) {
    /* Statements */
    let _n = _size_1(_t);
    return _withoutTrailing_2(
      _collect_2(
        _to_2(1n, _max_1(_t)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _boole_1(
            _anySatisfy_2(
              _to_2(1n, _n),
              sl.annotateFunction(function (_j) {
                /* Statements */
                let _k = _hyphenMinus_2(_plusSign_2(_j, _at_2(_t, _j)), _i);
                return _ampersand_2(
                  _greaterThanSign_2(_k, 0n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _divisible_2(_k, _n);
                  }, []),
                );
              }, ["j"]),
            ),
          );
        }, ["i"]),
      ),
      _isZero_1,
    );
  }, ["t"]),
  "{ :t |\n\t\tlet n = t.size;\n\t\t1L.to(t.max).collect { :i |\n\t\t\t1L.to(n).anySatisfy { :j |\n\t\t\t\tlet k = (j + t[j] - i);\n\t\t\t\t(k > 0L) & {\n\t\t\t\t\tk.divisible(n)\n\t\t\t\t}\n\t\t\t}.boole\n\t\t}.withoutTrailing(isZero/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Siteswap",
  "siteswapStateAllowedTransitions",
  ["sigma"],
  sl.annotateFunction(function (_sigma) {
    /* Statements */
    let _n = _size_1(_sigma);
    return _if_3(
      _equalsSign_2(_at_2(_sigma, 1n), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _select_2(
          _to_2(1n, _n),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_j, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_at_2(_sigma, _plusSign_2(_j, 1n)), 0n);
              }, []),
            );
          }, ["j"]),
        );
      }, []),
    );
  }, ["sigma"]),
  "{ :sigma |\n\t\tlet n = sigma.size;\n\t\t(sigma[1L] = 0L).if {\n\t\t\t[0L]\n\t\t} {\n\t\t\t1L.to(n).select { :j |\n\t\t\t\t(j = n) | {\n\t\t\t\t\tsigma[j + 1L] = 0L\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Siteswap",
  "siteswapStateTransition",
  ["sigma", "j"],
  sl.annotateFunction(function (_sigma, _j) {
    /* Statements */
    let _n = _size_1(_sigma);
    let _m = _max_2(_n, _j);
    let _r = _List_2(_m, 0n);
    _if_3(
      _equalsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _putInPlace_3(_r, _k, _at_2(_sigma, _plusSign_2(_k, 1n)));
          }, ["k"]),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_r, _j, 1n);
        return _collect_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_k) {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_k, _j),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _r,
                  _k,
                  _at_2(_sigma, _plusSign_2(_k, 1n)),
                );
              }, []),
            );
          }, ["k"]),
        );
      }, []),
    );
    return _r;
  }, ["sigma", "j"]),
  "{ :sigma :j |\n\t\tlet n = sigma.size;\n\t\tlet m = n.max(j);\n\t\tlet r = List(m, 0L);\n\t\t(j = 0L).if {\n\t\t\t1L.to(n - 1L).collect { :k |\n\t\t\t\tr[k] := sigma[k + 1L]\n\t\t\t}\n\t\t} {\n\t\t\tr[j] := 1L;\n\t\t\t1L.to(n - 1L).collect { :k |\n\t\t\t\t(k != j).ifTrue {\n\t\t\t\t\tr[k] := sigma[k + 1L]\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Siteswap",
  "siteswapStateAllowedTransitions",
  ["sigma", "h"],
  sl.annotateFunction(function (_sigma, _h) {
    /* Statements */
    return _siteswapStateAllowedTransitions_1(
      _reverse_1(_integerDigits_3(_sigma, 2n, _h)),
    );
  }, ["sigma", "h"]),
  "{ :sigma :h |\n\t\tsigma.integerDigits(2L, h)\n\t\t.reverse\n\t\t.siteswapStateAllowedTransitions\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Siteswap",
  "siteswapStateAllowedTransitions",
  ["sigma", "h"],
  sl.annotateFunction(function (_sigma, _h) {
    /* Statements */
    return _siteswapStateAllowedTransitions_1(
      _reverse_1(_integerDigits_3(_sigma, 2n, _h)),
    );
  }, ["sigma", "h"]),
  "{ :sigma :h |\n\t\tsigma.integerDigits(2L, h)\n\t\t.reverse\n\t\t.siteswapStateAllowedTransitions\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Siteswap",
  "siteswapStateTransition",
  ["sigma", "j"],
  sl.annotateFunction(function (_sigma, _j) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignGreaterThanSign_2(_sigma, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(
            _bitXor_2(_sigma, _lessThanSignLessThanSign_2(1n, _j)),
            1n,
          ),
          2n,
        );
      }, []),
    );
  }, ["sigma", "j"]),
  "{ :sigma :j |\n\t\t(j = 0L).if {\n\t\t\tsigma >> 1L\n\t\t} {\n\t\t\tsigma.bitXor(1L << j) - 1L / 2L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Siteswap",
  "siteswapStateTransition",
  ["sigma", "j"],
  sl.annotateFunction(function (_sigma, _j) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_j, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _greaterThanSignGreaterThanSign_2(_sigma, 1n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidus_2(
          _hyphenMinus_2(
            _bitXor_2(_sigma, _lessThanSignLessThanSign_2(1n, _j)),
            1n,
          ),
          2n,
        );
      }, []),
    );
  }, ["sigma", "j"]),
  "{ :sigma :j |\n\t\t(j = 0L).if {\n\t\t\tsigma >> 1L\n\t\t} {\n\t\t\tsigma.bitXor(1L << j) - 1L / 2L\n\t\t}\n\t}",
);
