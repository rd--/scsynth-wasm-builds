sl.addType(
  false,
  "PermuteBenchmark",
  "PermuteBenchmark",
  ["@Object"],
  ["count", "v"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "PermuteBenchmark",
);

sl.addMethodToExistingType(
  "PermuteBenchmark",
  "PermuteBenchmark",
  "benchmark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _countMutateInPlace_2(_self, 0n);
    _vMutateInPlace_2(_self, [0n, 0n, 0n, 0n, 0n, 0n]);
    _permute_2(_self, 6n);
    return _count_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tself.count := 0;\n\t\tself.v := [0, 0, 0, 0, 0, 0];\n\t\tself.permute(6);\n\t\tself.count\n\t}",
);

sl.addMethodToExistingType(
  "PermuteBenchmark",
  "PermuteBenchmark",
  "permute",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    _countMutateInPlace_2(_self, _plusSign_2(_count_1(_self), 1n));
    return _ifTrue_2(
      _exclamationMarkEqualsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        _permute_2(_self, _hyphenMinus_2(_n, 1n));
        return _toByDo_4(
          _n,
          1n,
          -1n,
          sl.annotateFunction(function (_i) {
            /* Statements */
            _swapWith_3(_self, _n, _i);
            _permute_2(_self, _hyphenMinus_2(_n, 1n));
            return _swapWith_3(_self, _n, _i);
          }, ["i"]),
        );
      }, []),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.count := self.count + 1;\n\t\t(n != 0).ifTrue {\n\t\t\tself.permute(n - 1);\n\t\t\tn.toByDo(1, -1) { :i |\n\t\t\t\tself.swapWith(n,i);\n\t\t\t\tself.permute(n - 1);\n\t\t\t\tself.swapWith(n,i)\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "PermuteBenchmark",
  "PermuteBenchmark",
  "swapWith",
  ["self", "i", "j"],
  sl.annotateFunction(function (_self, _i, _j) {
    /* Statements */
    let _tmp = _at_2(_v_1(_self), _i);
    _putInPlace_3(_v_1(_self), _i, _at_2(_v_1(_self), _j));
    return _putInPlace_3(_v_1(_self), _j, _tmp);
  }, ["self", "i", "j"]),
  "{ :self :i :j |\n\t\tlet tmp = self.v[i];\n\t\tself.v[i] := self.v[j];\n\t\tself.v[j] := tmp\n\t}",
);

sl.addMethodToExistingType(
  "PermuteBenchmark",
  "PermuteBenchmark",
  "verifyResult",
  ["self", "result"],
  sl.annotateFunction(function (_self, _result) {
    /* Statements */
    return _equalsSign_2(_result, 8660n);
  }, ["self", "result"]),
  "{ :self :result |\n\t\tresult = 8660\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "PermuteBenchmark",
  "PermuteBenchmark",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newPermuteBenchmark_0());
  }, []),
  "{\n\t\tnewPermuteBenchmark().benchmark\n\t}",
);
