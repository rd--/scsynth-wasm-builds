sl.addType(
  false,
  "StorageBenchark",
  "StorageBenchmark",
  ["@Object"],
  ["count"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "StorageBenchark",
);

sl.addMethodToExistingType(
  "StorageBenchark",
  "StorageBenchmark",
  "benchmark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _random = _SomRandom_0();
    _countMutateInPlace_2(_self, 0n);
    _buildTreeDepthWith_3(_self, 7n, _random);
    return _count_1(_self);
  }, ["self"]),
  "{ :self |\n\t\tlet random = SomRandom();\n\t\tself.count := 0;\n\t\tself.buildTreeDepthWith(7, random);\n\t\tself.count\n\t}",
);

sl.addMethodToExistingType(
  "StorageBenchark",
  "StorageBenchmark",
  "buildTreeDepthWith",
  ["self", "depth", "random"],
  sl.annotateFunction(function (_self, _depth, _random) {
    /* Statements */
    _countMutateInPlace_2(_self, _plusSign_2(_count_1(_self), 1n));
    return _if_3(
      _equalsSign_2(_depth, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _List_2(
          _plusSign_2(_percentSign_2(_next_1(_random), 10n), 1n),
          null,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _array_2(
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _buildTreeDepthWith_3(
              _self,
              _hyphenMinus_2(_depth, 1n),
              _random,
            );
          }, ["i"]),
          [4n],
        );
      }, []),
    );
  }, ["self", "depth", "random"]),
  "{ :self :depth :random |\n\t\tself.count := self.count + 1;\n\t\t(depth = 1).if {\n\t\t\tList(random.next % 10 + 1, nil)\n\t\t} {\n\t\t\t{ :i |\n\t\t\t\tself.buildTreeDepthWith(depth - 1, random)\n\t\t\t}.array([4])\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "StorageBenchmark",
  "StorageBenchark",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newStorageBenchark_0());
  }, []),
  "{\n\t\tnewStorageBenchark().benchmark\n\t}",
);
