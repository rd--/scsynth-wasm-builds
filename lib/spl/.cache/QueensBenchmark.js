sl.addType(
  false,
  "QueensBenchmark",
  "QueensBenchmark",
  ["@Object"],
  ["freeMaxs", "freeRows", "freeMins", "queenRows"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "QueensBenchmark",
);

sl.addMethodToExistingType(
  "QueensBenchmark",
  "QueensBenchmark",
  "benchmark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _result = true;
    _toDo_3(
      1n,
      10n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _result = _ampersand_2(
          _result,
          sl.annotateFunction(function () {
            /* Statements */
            return _queens_1(_self);
          }, []),
        );
      }, ["i"]),
    );
    return _result;
  }, ["self"]),
  "{ :self |\n\t\tlet result = true;\n\t\t1.toDo(10) { :i |\n\t\t\tresult := result & { self.queens }\n\t\t};\n\t\tresult\n\t}",
);

sl.addMethodToExistingType(
  "QueensBenchmark",
  "QueensBenchmark",
  "placeQueen",
  ["self", "c"],
  sl.annotateFunction(function (_self, _c) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      _toDo_3(
        1n,
        8n,
        sl.annotateFunction(function (_r) {
          /* Statements */
          return _ifTrue_2(
            _rowColumn_3(_self, _r, _c),
            sl.annotateFunction(function () {
              /* Statements */
              _putInPlace_3(_queenRows_1(_self), _r, _c);
              _rowColumnPutInPlace_4(_self, _r, _c, false);
              _ifTrue_2(
                _equalsSign_2(_c, 8n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
              _ifTrue_2(
                _placeQueen_2(_self, _plusSign_2(_c, 1n)),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _return_1(true);
                }, []),
              );
              return _rowColumnPutInPlace_4(_self, _r, _c, true);
            }, []),
          );
        }, ["r"]),
      );
      return false;
    }, ["return/1"]));
  }, ["self", "c"]),
  "{ :self :c |\n\t\twithReturn { :return/1 |\n\t\t\t1.toDo(8) { :r |\n\t\t\t\tself.rowColumn(r, c).ifTrue {\n\t\t\t\t\tself.queenRows[r] := c;\n\t\t\t\t\tself.rowColumnPut!(r, c, false);\n\t\t\t\t\t(c = 8).ifTrue {\n\t\t\t\t\t\ttrue.return\n\t\t\t\t\t};\n\t\t\t\t\tself.placeQueen(c + 1).ifTrue {\n\t\t\t\t\t\ttrue.return\n\t\t\t\t\t};\n\t\t\t\t\tself.rowColumnPut!(r, c, true)\n\t\t\t\t}\n\t\t\t};\n\t\t\tfalse\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "QueensBenchmark",
  "QueensBenchmark",
  "queens",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _freeRowsMutateInPlace_2(_self, _List_2(8n, true));
    _freeMaxsMutateInPlace_2(_self, _List_2(16n, true));
    _freeMinsMutateInPlace_2(_self, _List_2(16n, true));
    _queenRowsMutateInPlace_2(_self, _List_2(8n, -1n));
    return _placeQueen_2(_self, 1n);
  }, ["self"]),
  "{ :self |\n\t\tself.freeRows := List(8, true);\n\t\tself.freeMaxs := List(16, true);\n\t\tself.freeMins := List(16, true);\n\t\tself.queenRows := List(8, -1);\n\t\tself.placeQueen(1)\n\t}",
);

sl.addMethodToExistingType(
  "QueensBenchmark",
  "QueensBenchmark",
  "rowColumn",
  ["self", "r", "c"],
  sl.annotateFunction(function (_self, _r, _c) {
    /* Statements */
    return _ampersand_2(
      _at_2(_freeRows_1(_self), _r),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _at_2(_freeMaxs_1(_self), _plusSign_2(_c, _r)),
          sl.annotateFunction(function () {
            /* Statements */
            return _at_2(
              _freeMins_1(_self),
              _plusSign_2(_hyphenMinus_2(_c, _r), 8n),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "r", "c"]),
  "{ :self :r :c |\n\t\tself.freeRows[r] & {\n\t\t\tself.freeMaxs[c + r] & {\n\t\t\t\tself.freeMins[c - r + 8]\n\t\t\t}\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "QueensBenchmark",
  "QueensBenchmark",
  "rowColumnPutInPlace",
  ["self", "r", "c", "v"],
  sl.annotateFunction(function (_self, _r, _c, _v) {
    /* Statements */
    _putInPlace_3(_freeRows_1(_self), _r, _v);
    _putInPlace_3(_freeMaxs_1(_self), _plusSign_2(_c, _r), _v);
    return _putInPlace_3(
      _freeMins_1(_self),
      _plusSign_2(_hyphenMinus_2(_c, _r), 8n),
      _v,
    );
  }, ["self", "r", "c", "v"]),
  "{ :self :r :c :v |\n\t\tself.freeRows[r] := v;\n\t\tself.freeMaxs[c + r] := v;\n\t\tself.freeMins[c - r + 8] := v\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Void",
  "QueensBenchmark",
  "QueensBenchmark",
  [],
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newQueensBenchmark_0());
  }, []),
  "{\n\t\tnewQueensBenchmark().benchmark\n\t}",
);
