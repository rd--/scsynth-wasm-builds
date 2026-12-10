_declareType_6("QueensBenchmark", false, "QueensBenchmark", ["@Object"], [
  "freeMaxs",
  "freeRows",
  "freeMins",
  "queenRows",
], null);
_declareMethodList_3(["QueensBenchmark"], "QueensBenchmark", [[
  ["benchmark"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHJlc3VsdCA9IHRydWU7CgkJMS50b0RvKDEwKSB7IDppIHwKCQkJcmVzdWx0IDo9IHJlc3VsdCAmIHsgc2VsZi5xdWVlbnMgfQoJCX07CgkJcmVzdWx0Cgl9",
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
], [
  ["placeQueen"],
  ["self", "c"],
  "eyA6c2VsZiA6YyB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCTEudG9Ebyg4KSB7IDpyIHwKCQkJCXNlbGYucm93Q29sdW1uKHIsIGMpLmlmVHJ1ZSB7CgkJCQkJc2VsZi5xdWVlblJvd3Nbcl0gOj0gYzsKCQkJCQlzZWxmLnJvd0NvbHVtblB1dCEociwgYywgZmFsc2UpOwoJCQkJCShjID0gOCkuaWZUcnVlIHsKCQkJCQkJdHJ1ZS5yZXR1cm4KCQkJCQl9OwoJCQkJCXNlbGYucGxhY2VRdWVlbihjICsgMSkuaWZUcnVlIHsKCQkJCQkJdHJ1ZS5yZXR1cm4KCQkJCQl9OwoJCQkJCXNlbGYucm93Q29sdW1uUHV0IShyLCBjLCB0cnVlKQoJCQkJfQoJCQl9OwoJCQlmYWxzZQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _c) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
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
], [
  ["queens"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmVlUm93cyA6PSBMaXN0KDgsIHRydWUpOwoJCXNlbGYuZnJlZU1heHMgOj0gTGlzdCgxNiwgdHJ1ZSk7CgkJc2VsZi5mcmVlTWlucyA6PSBMaXN0KDE2LCB0cnVlKTsKCQlzZWxmLnF1ZWVuUm93cyA6PSBMaXN0KDgsIC0xKTsKCQlzZWxmLnBsYWNlUXVlZW4oMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _freeRowsMutateInPlace_2(_self, _List_2(8n, true));
    _freeMaxsMutateInPlace_2(_self, _List_2(16n, true));
    _freeMinsMutateInPlace_2(_self, _List_2(16n, true));
    _queenRowsMutateInPlace_2(_self, _List_2(8n, -1n));
    return _placeQueen_2(_self, 1n);
  }, ["self"]),
], [
  ["rowColumn"],
  ["self", "r", "c"],
  "eyA6c2VsZiA6ciA6YyB8CgkJc2VsZi5mcmVlUm93c1tyXSAmIHsKCQkJc2VsZi5mcmVlTWF4c1tjICsgcl0gJiB7CgkJCQlzZWxmLmZyZWVNaW5zW2MgLSByICsgOF0KCQkJfQoJCX0KCX0=",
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
], [
  ["rowColumnPutInPlace"],
  ["self", "r", "c", "v"],
  "eyA6c2VsZiA6ciA6YyA6diB8CgkJc2VsZi5mcmVlUm93c1tyXSA6PSB2OwoJCXNlbGYuZnJlZU1heHNbYyArIHJdIDo9IHY7CgkJc2VsZi5mcmVlTWluc1tjIC0gciArIDhdIDo9IHYKCX0=",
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
]]);
_declareMethodList_3(["Void"], "QueensBenchmark", [[
  ["QueensBenchmark"],
  [],
  "ewoJCW5ld1F1ZWVuc0JlbmNobWFyaygpLmJlbmNobWFyawoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _benchmark_1(_newQueensBenchmark_0());
  }, []),
]]);
