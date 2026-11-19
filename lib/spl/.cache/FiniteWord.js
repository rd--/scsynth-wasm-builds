sl.extendTypeOrTraitWithMethod(
  "List",
  "FiniteWord",
  "isLyndonWord",
  ["self", "alphabet"],
  sl.annotateFunction(function (_self, _alphabet) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return false;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _n = _size_1(_self);
        let _i = 1n;
        let _j = 2n;
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Block definition: _return_1",
          ); /* Statements */
          _whileTrue_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSignEqualsSign_2(_j, _n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              let _a = _at_2(_alphabet, _at_2(_self, _i));
              let _b = _at_2(_alphabet, _at_2(_self, _j));
              return _if_3(
                _equalsSign_2(_a, _b),
                sl.annotateFunction(function () {
                  /* Statements */
                  _i = _plusSign_2(_i, 1n);
                  return _j = _plusSign_2(_j, 1n);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _precedes_2(_a, _b),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _i = 1n;
                      return _j = _plusSign_2(_j, 1n);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _return_1(false);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
          return _equalsSign_2(_i, 1n);
        }, ["return/1"]));
      }, []),
    );
  }, ["self", "alphabet"]),
  "{ :self :alphabet |\n\t\tself.isEmpty.if {\n\t\t\tfalse\n\t\t} {\n\t\t\tlet n = self.size;\n\t\t\tlet i = 1;\n\t\t\tlet j = 2;\n\t\t\twithReturn { :return/1 |\n\t\t\t\t{ j <= n }.whileTrue {\n\t\t\t\t\tlet a = alphabet[self[i]];\n\t\t\t\t\tlet b = alphabet[self[j]];\n\t\t\t\t\t(a = b).if {\n\t\t\t\t\t\ti := i + 1;\n\t\t\t\t\t\tj := j + 1\n\t\t\t\t\t} {\n\t\t\t\t\t\ta.precedes(b).if {\n\t\t\t\t\t\t\ti := 1;\n\t\t\t\t\t\t\tj := j + 1\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tfalse.return\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\ti = 1\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FiniteWord",
  "isLyndonWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _letters = _sort_1(_nub_1(_self));
    let _alphabet = _Map_1(_withIndexCollect_2(_letters, _Association_2));
    return _isLyndonWord_2(_self, _alphabet);
  }, ["self"]),
  "{ :self |\n\t\tlet letters = self.nub.sort;\n\t\tlet alphabet = letters.withIndexCollect(Association/2).Map;\n\t\tself.isLyndonWord(alphabet)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "FiniteWord",
  "lyndonWords",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _answer = [];
    _lyndonWordsDo_3(
      _self,
      _anInteger,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tlet answer = [];\n\t\tself.lyndonWordsDo(anInteger) { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);
