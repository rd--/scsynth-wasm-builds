sl.extendTypeOrTraitWithMethod(
  "Float",
  "SieveBenchmark",
  "sieveBenchmark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_sieveOfEratosthenes_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.sieveOfEratosthenes.size\n\t}",
);
