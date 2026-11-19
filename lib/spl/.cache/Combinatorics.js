sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "bellNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "bellNumber: n < 0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _list = _List_2(_self, null);
            _putInPlace_3(_list, 1n, 1n);
            _toDo_3(
              2n,
              _self,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _toDo_3(
                  1n,
                  _hyphenMinus_2(_i, 2n),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    let _k = _hyphenMinus_2(_hyphenMinus_2(_i, _j), 1n);
                    return _putInPlace_3(
                      _list,
                      _k,
                      _plusSign_2(
                        _at_2(_list, _k),
                        _at_2(_list, _hyphenMinus_2(_i, _j)),
                      ),
                    );
                  }, ["j"]),
                );
                return _putInPlace_3(
                  _list,
                  _i,
                  _plusSign_2(
                    _at_2(_list, 1n),
                    _at_2(_list, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _at_2(_list, _self);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0L).if {\n\t\t\tself.error('bellNumber: n < 0')\n\t\t} {\n\t\t\t(self < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tlet list = List(self, nil);\n\t\t\t\tlist[1L] := 1L;\n\t\t\t\t2L.toDo(self) { :i |\n\t\t\t\t\t1L.toDo(i - 2L) { :j |\n\t\t\t\t\t\tlet k = i - j - 1L;\n\t\t\t\t\t\tlist[k] := list[k] + list[i - j]\n\t\t\t\t\t};\n\t\t\t\t\tlist[i] := list[1L] + list[i - 1L]\n\t\t\t\t};\n\t\t\t\tlist[self]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "bellNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _lessThanSign_2(_self, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "bellNumber: n < 0");
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSign_2(_self, 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return 1n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _list = _List_2(_self, null);
            _putInPlace_3(_list, 1n, 1n);
            _toDo_3(
              2n,
              _self,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _toDo_3(
                  1n,
                  _hyphenMinus_2(_i, 2n),
                  sl.annotateFunction(function (_j) {
                    /* Statements */
                    let _k = _hyphenMinus_2(_hyphenMinus_2(_i, _j), 1n);
                    return _putInPlace_3(
                      _list,
                      _k,
                      _plusSign_2(
                        _at_2(_list, _k),
                        _at_2(_list, _hyphenMinus_2(_i, _j)),
                      ),
                    );
                  }, ["j"]),
                );
                return _putInPlace_3(
                  _list,
                  _i,
                  _plusSign_2(
                    _at_2(_list, 1n),
                    _at_2(_list, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _at_2(_list, _self);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\t(self < 0L).if {\n\t\t\tself.error('bellNumber: n < 0')\n\t\t} {\n\t\t\t(self < 2L).if {\n\t\t\t\t1L\n\t\t\t} {\n\t\t\t\tlet list = List(self, nil);\n\t\t\t\tlist[1L] := 1L;\n\t\t\t\t2L.toDo(self) { :i |\n\t\t\t\t\t1L.toDo(i - 2L) { :j |\n\t\t\t\t\t\tlet k = i - j - 1L;\n\t\t\t\t\t\tlist[k] := list[k] + list[i - j]\n\t\t\t\t\t};\n\t\t\t\t\tlist[i] := list[1L] + list[i - 1L]\n\t\t\t\t};\n\t\t\t\tlist[self]\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "bellStrings",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _bellStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tbellStringsDo(n) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "bellStrings",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _bellStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tbellStringsDo(n) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "bellStringsDo",
  ["n", "receive/1"],
  sl.annotateFunction(function (_n, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    let _maxima = [];
    let _first = _List_2(_n, true);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = 0n;
            _if_3(
              _at_2(_first, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_first, _index, false);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEmpty_1(_maxima),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = 1n;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = _at_2(_word, _at_2(_maxima, 1n));
                  }, []),
                );
              }, []),
            );
            _putInPlace_3(_word, _index, _plusSign_2(_m, 1n));
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_plusSign_2(_m, 1n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addFirstInPlace_2(_maxima, _index);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "receive/1"]),
  "{ :n :receive/1 |\n\t\tlet word = List(n, 0);\n\t\tlet focus = (n + 1).iota;\n\t\tlet start = List(n, 0);\n\t\tlet maxima = [];\n\t\tlet first = List(n, true);\n\t\treceive(word);\n\t\t{ focus[1] < n }.whileTrue {\n\t\t\tlet index = focus[1];\n\t\t\tfocus[1] := 1;\n\t\t\t(word[index] = start[index]).if {\n\t\t\t\tlet m = 0;\n\t\t\t\tfirst[index].if {\n\t\t\t\t\tfirst[index] := false\n\t\t\t\t} {\n\t\t\t\t\tmaxima.isEmpty.if {\n\t\t\t\t\t\tm := 1\n\t\t\t\t\t} {\n\t\t\t\t\t\tm := word[maxima[1]]\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tword[index] := m + 1;\n\t\t\t\t(m + 1 != 1).ifTrue {\n\t\t\t\t\tmaxima.addFirst!(index)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(word[index] = 2 & { start[index] = 1 }).if {\n\t\t\t\t\tword[index] := word[index] - 2;\n\t\t\t\t\t(maxima[1] = index).ifTrue {\n\t\t\t\t\t\tmaxima.removeFirst!\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index] - 1;\n\t\t\t\t\t(maxima[1] = index).ifTrue {\n\t\t\t\t\t\tmaxima.removeFirst!\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\treceive(word);\n\t\t\t((word[index] + start[index]) = 1).ifTrue {\n\t\t\t\tfocus[index] := focus[index + 1];\n\t\t\t\tfocus[index + 1] := index + 1;\n\t\t\t\tstart[index] := word[index]\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "bellStringsDo",
  ["n", "receive/1"],
  sl.annotateFunction(function (_n, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    let _maxima = [];
    let _first = _List_2(_n, true);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            let _m = 0n;
            _if_3(
              _at_2(_first, _index),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_first, _index, false);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isEmpty_1(_maxima),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = 1n;
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _m = _at_2(_word, _at_2(_maxima, 1n));
                  }, []),
                );
              }, []),
            );
            _putInPlace_3(_word, _index, _plusSign_2(_m, 1n));
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_plusSign_2(_m, 1n), 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _addFirstInPlace_2(_maxima, _index);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
                return _ifTrue_2(
                  _equalsSign_2(_at_2(_maxima, 1n), _index),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _removeFirstInPlace_1(_maxima);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "receive/1"]),
  "{ :n :receive/1 |\n\t\tlet word = List(n, 0);\n\t\tlet focus = (n + 1).iota;\n\t\tlet start = List(n, 0);\n\t\tlet maxima = [];\n\t\tlet first = List(n, true);\n\t\treceive(word);\n\t\t{ focus[1] < n }.whileTrue {\n\t\t\tlet index = focus[1];\n\t\t\tfocus[1] := 1;\n\t\t\t(word[index] = start[index]).if {\n\t\t\t\tlet m = 0;\n\t\t\t\tfirst[index].if {\n\t\t\t\t\tfirst[index] := false\n\t\t\t\t} {\n\t\t\t\t\tmaxima.isEmpty.if {\n\t\t\t\t\t\tm := 1\n\t\t\t\t\t} {\n\t\t\t\t\t\tm := word[maxima[1]]\n\t\t\t\t\t}\n\t\t\t\t};\n\t\t\t\tword[index] := m + 1;\n\t\t\t\t(m + 1 != 1).ifTrue {\n\t\t\t\t\tmaxima.addFirst!(index)\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(word[index] = 2 & { start[index] = 1 }).if {\n\t\t\t\t\tword[index] := word[index] - 2;\n\t\t\t\t\t(maxima[1] = index).ifTrue {\n\t\t\t\t\t\tmaxima.removeFirst!\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index] - 1;\n\t\t\t\t\t(maxima[1] = index).ifTrue {\n\t\t\t\t\t\tmaxima.removeFirst!\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\treceive(word);\n\t\t\t((word[index] + start[index]) = 1).ifTrue {\n\t\t\t\tfocus[index] := focus[index + 1];\n\t\t\t\tfocus[index + 1] := index + 1;\n\t\t\t\tstart[index] := word[index]\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "binaryCombinations",
  ["s", "t"],
  sl.annotateFunction(function (_s, _t) {
    /* Statements */
    let _r = [];
    _binaryCombinationsDo_3(
      _s,
      _t,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _addInPlace_2(_r, _copy_1(_b));
      }, ["b"]),
    );
    return _r;
  }, ["s", "t"]),
  "{ :s :t |\n\t\tlet r = [];\n\t\tbinaryCombinationsDo(s, t) { :b |\n\t\t\tr.add!(b.copy)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "binaryCombinations",
  ["s", "t"],
  sl.annotateFunction(function (_s, _t) {
    /* Statements */
    let _r = [];
    _binaryCombinationsDo_3(
      _s,
      _t,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _addInPlace_2(_r, _copy_1(_b));
      }, ["b"]),
    );
    return _r;
  }, ["s", "t"]),
  "{ :s :t |\n\t\tlet r = [];\n\t\tbinaryCombinationsDo(s, t) { :b |\n\t\t\tr.add!(b.copy)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "binaryCombinationsDo",
  ["s", "t", "visit/1"],
  sl.annotateFunction(function (_s, _t, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _s, _t, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_s, _t);
    let _b = _plusSignPlusSign_2(_List_2(_t, 1n), _List_2(_s, 0n));
    let _x = _t;
    let _y = _t;
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_b, _x, 0n);
        _putInPlace_3(_b, _y, 1n);
        _x = _plusSign_2(_x, 1n);
        _y = _plusSign_2(_y, 1n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_b, _x), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_b, _x, 1n);
            _putInPlace_3(_b, 1n, 0n);
            _ifTrue_2(
              _greaterThanSign_2(_y, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = 2n;
              }, []),
            );
            return _y = 1n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["s", "t", "visit/1"]),
  "{ :s :t :visit/1 |\n\t\tlet n = s + t;\n\t\tlet b = List(t, 1) ++ List(s, 0);\n\t\tlet x = t;\n\t\tlet y = t;\n\t\tvisit(b);\n\t\t{ x < n }.whileTrue {\n\t\t\tb[x] := 0;\n\t\t\tb[y] := 1;\n\t\t\tx := x + 1;\n\t\t\ty := y + 1;\n\t\t\t(b[x] = 0).ifTrue {\n\t\t\t\tb[x] := 1;\n\t\t\t\tb[1] := 0;\n\t\t\t\t(y > 2).ifTrue {\n\t\t\t\t\tx := 2\n\t\t\t\t};\n\t\t\t\ty := 1\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "binaryCombinationsDo",
  ["s", "t", "visit/1"],
  sl.annotateFunction(function (_s, _t, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _s, _t, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_s, _t);
    let _b = _plusSignPlusSign_2(_List_2(_t, 1n), _List_2(_s, 0n));
    let _x = _t;
    let _y = _t;
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_b, _x, 0n);
        _putInPlace_3(_b, _y, 1n);
        _x = _plusSign_2(_x, 1n);
        _y = _plusSign_2(_y, 1n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_b, _x), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_b, _x, 1n);
            _putInPlace_3(_b, 1n, 0n);
            _ifTrue_2(
              _greaterThanSign_2(_y, 2n),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = 2n;
              }, []),
            );
            return _y = 1n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["s", "t", "visit/1"]),
  "{ :s :t :visit/1 |\n\t\tlet n = s + t;\n\t\tlet b = List(t, 1) ++ List(s, 0);\n\t\tlet x = t;\n\t\tlet y = t;\n\t\tvisit(b);\n\t\t{ x < n }.whileTrue {\n\t\t\tb[x] := 0;\n\t\t\tb[y] := 1;\n\t\t\tx := x + 1;\n\t\t\ty := y + 1;\n\t\t\t(b[x] = 0).ifTrue {\n\t\t\t\tb[x] := 1;\n\t\t\t\tb[1] := 0;\n\t\t\t\t(y > 2).ifTrue {\n\t\t\t\t\tx := 2\n\t\t\t\t};\n\t\t\t\ty := 1\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "braceletCount",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _t1 = 0n;
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_percentSign_2(_n, _d), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t1 = _plusSign_2(
              _t1,
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
            );
          }, []),
        );
      }, ["d"]),
    );
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_n, 2n);
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _asterisk_2(_m, _plusSign_2(1n, _k)),
              _circumflexAccent_2(_k, _m),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _n,
              _circumflexAccent_2(
                _k,
                _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
              ),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet t1 = 0;\n\t\t1.toDo(n) { :d |\n\t\t\t((n % d) = 0).ifTrue {\n\t\t\t\tt1 := t1 + (d.eulerPhi * (k ^ (n // d)))\n\t\t\t}\n\t\t};\n\t\tn.isEven.if {\n\t\t\tlet m = n // 2;\n\t\t\t(t1 + (m * (1 + k) * (k ^ m))) // (2 * n)\n\t\t} {\n\t\t\t(t1 + (n * (k ^ ((n + 1) // 2)))) // (2 * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "braceletCount",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _t1 = 0n;
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_d) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_percentSign_2(_n, _d), 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _t1 = _plusSign_2(
              _t1,
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
            );
          }, []),
        );
      }, ["d"]),
    );
    return _if_3(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = _solidusSolidus_2(_n, 2n);
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _asterisk_2(_m, _plusSign_2(1n, _k)),
              _circumflexAccent_2(_k, _m),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _solidusSolidus_2(
          _plusSign_2(
            _t1,
            _asterisk_2(
              _n,
              _circumflexAccent_2(
                _k,
                _solidusSolidus_2(_plusSign_2(_n, 1n), 2n),
              ),
            ),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet t1 = 0;\n\t\t1.toDo(n) { :d |\n\t\t\t((n % d) = 0).ifTrue {\n\t\t\t\tt1 := t1 + (d.eulerPhi * (k ^ (n // d)))\n\t\t\t}\n\t\t};\n\t\tn.isEven.if {\n\t\t\tlet m = n // 2;\n\t\t\t(t1 + (m * (1 + k) * (k ^ m))) // (2 * n)\n\t\t} {\n\t\t\t(t1 + (n * (k ^ ((n + 1) // 2)))) // (2 * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "bracelets",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _braceletsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tbraceletsDo(n, k) { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "bracelets",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _braceletsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tbraceletsDo(n, k) { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "braceletsDo",
  ["n", "k", "receive/1"],
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _k, _receive_1",
    ); /* Primitive */
    let n = sl.toFloat(_n);
    let k = sl.toFloat(_k);
    let a = [];
    let i = -1;
    function checkRev(t, i) {
      while (++i < (t + 1) / 2 + 1) {
        if (a[i] < a[t - i + 1]) {
          return 0;
        }
        if (a[i] > a[t - i + 1]) {
          return -1;
        }
      }
      return 1;
    }
    function genBracelets(t, p, r, u, v, rs) {
      if (t - 1 > (n - r) / 2 + r) {
        if (a[t - 1] > a[n - t + 2 + r]) {
          rs = false;
        } else if (a[t - 1] < a[n - t + 2 + r]) {
          rs = true;
        }
      }
      if (t > n) {
        if (!rs && n % p === 0) {
          _receive_1(a.slice(1));
        }
      } else {
        a[t] = a[t - p];
        v = a[t] === a[1] ? v + 1 : 0;
        if (u === -1 && a[t - 1] !== a[1]) {
          u = r = t - 2;
        }
        if (u === -1 || t !== n || a[n] !== a[1]) {
          if (u === v) {
            let rev = checkRev(t, u);
            if (rev !== -1) {
              genBracelets(t + 1, p, rev ? t : r, u, v, rev ? false : rs);
            }
          } else {
            genBracelets(t + 1, p, r, u, v, rs);
          }
        }
        for (let j = a[t - p] + 1; j < k; j++) {
          a[t] = j;
          if (t === 1) {
            /* Errata: https://www.socs.uoguelph.ca/~sawada/pub.html */
            genBracelets(t + 1, t, 1, 1, 1, rs);
          }
          {
            genBracelets(t + 1, t, r, u, 0, rs);
          }
        }
      }
    }
    while (++i < n) {
      a[i] = 0;
    }
    return genBracelets(1, 1, 1, -1, 0, false);
  }, ["n", "k", "receive/1"]),
  "{ :n :k :receive/1 |\n\t\t/* https://www.jasondavies.com/necklaces/necklaces.js */\n\t\t<primitive:\n\t\tlet n = sl.toFloat(_n);\n\t\tlet k = sl.toFloat(_k);\n\t\tlet a = [];\n\t\tlet i = -1;\n\t\tfunction checkRev(t, i) {\n\t\t\twhile (++i < (t + 1) / 2 + 1) {\n\t\t\t\tif (a[i] < a[t - i + 1]) {\n\t\t\t\t\treturn 0;\n\t\t\t\t}\n\t\t\t\tif (a[i] > a[t - i + 1]) {\n\t\t\t\t\treturn -1;\n\t\t\t\t}\n\t\t\t}\n\t\t\treturn 1;\n\t\t}\n\t\tfunction genBracelets(t, p, r, u, v, rs) {\n\t\t\tif (t - 1 > (n - r) / 2 + r) {\n\t\t\t\tif (a[t - 1] > a[n - t + 2 + r]) {\n\t\t\t\t\trs = false;\n\t\t\t\t} else if (a[t - 1] < a[n - t + 2 + r]) {\n\t\t\t\t\trs = true;\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (t > n) {\n\t\t\t\tif (!rs && n % p === 0) {\n\t\t\t\t\t_receive_1(a.slice(1));\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\ta[t] = a[t - p];\n\t\t\t\tv = a[t] === a[1] ? v + 1 : 0;\n\t\t\t\tif (u === -1 && a[t - 1] !== a[1]) {\n\t\t\t\t\tu = r = t - 2;\n\t\t\t\t}\n\t\t\t\tif (u === -1 || t !== n || a[n] !== a[1]) {\n\t\t\t\t\tif (u === v) {\n\t\t\t\t\t\tlet rev = checkRev(t, u);\n\t\t\t\t\t\tif (rev !== -1) {\n\t\t\t\t\t\t\tgenBracelets(t + 1, p, rev ? t : r, u, v, rev ? false : rs);\n\t\t\t\t\t\t}\n\t\t\t\t\t} else {\n\t\t\t\t\t\tgenBracelets(t + 1, p, r, u, v, rs);\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\tfor (let j = a[t - p] + 1; j < k; j++) {\n\t\t\t\t\ta[t] = j;\n\t\t\t\t\tif (t === 1) {\n\t\t\t\t\t\t/* Errata: https://www.socs.uoguelph.ca/~sawada/pub.html */\n\t\t\t\t\t\tgenBracelets(t + 1, t, 1, 1, 1, rs);\n\t\t\t\t\t} {\n\t\t\t\t\t\tgenBracelets(t + 1, t , r, u, 0, rs);\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\twhile (++i < n) {\n\t\t\ta[i] = 0;\n\t\t}\n\t\treturn genBracelets(1, 1, 1, -1, 0, false);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "braceletsDo",
  ["n", "k", "receive/1"],
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _k, _receive_1",
    ); /* Primitive */
    let n = sl.toFloat(_n);
    let k = sl.toFloat(_k);
    let a = [];
    let i = -1;
    function checkRev(t, i) {
      while (++i < (t + 1) / 2 + 1) {
        if (a[i] < a[t - i + 1]) {
          return 0;
        }
        if (a[i] > a[t - i + 1]) {
          return -1;
        }
      }
      return 1;
    }
    function genBracelets(t, p, r, u, v, rs) {
      if (t - 1 > (n - r) / 2 + r) {
        if (a[t - 1] > a[n - t + 2 + r]) {
          rs = false;
        } else if (a[t - 1] < a[n - t + 2 + r]) {
          rs = true;
        }
      }
      if (t > n) {
        if (!rs && n % p === 0) {
          _receive_1(a.slice(1));
        }
      } else {
        a[t] = a[t - p];
        v = a[t] === a[1] ? v + 1 : 0;
        if (u === -1 && a[t - 1] !== a[1]) {
          u = r = t - 2;
        }
        if (u === -1 || t !== n || a[n] !== a[1]) {
          if (u === v) {
            let rev = checkRev(t, u);
            if (rev !== -1) {
              genBracelets(t + 1, p, rev ? t : r, u, v, rev ? false : rs);
            }
          } else {
            genBracelets(t + 1, p, r, u, v, rs);
          }
        }
        for (let j = a[t - p] + 1; j < k; j++) {
          a[t] = j;
          if (t === 1) {
            /* Errata: https://www.socs.uoguelph.ca/~sawada/pub.html */
            genBracelets(t + 1, t, 1, 1, 1, rs);
          }
          {
            genBracelets(t + 1, t, r, u, 0, rs);
          }
        }
      }
    }
    while (++i < n) {
      a[i] = 0;
    }
    return genBracelets(1, 1, 1, -1, 0, false);
  }, ["n", "k", "receive/1"]),
  "{ :n :k :receive/1 |\n\t\t/* https://www.jasondavies.com/necklaces/necklaces.js */\n\t\t<primitive:\n\t\tlet n = sl.toFloat(_n);\n\t\tlet k = sl.toFloat(_k);\n\t\tlet a = [];\n\t\tlet i = -1;\n\t\tfunction checkRev(t, i) {\n\t\t\twhile (++i < (t + 1) / 2 + 1) {\n\t\t\t\tif (a[i] < a[t - i + 1]) {\n\t\t\t\t\treturn 0;\n\t\t\t\t}\n\t\t\t\tif (a[i] > a[t - i + 1]) {\n\t\t\t\t\treturn -1;\n\t\t\t\t}\n\t\t\t}\n\t\t\treturn 1;\n\t\t}\n\t\tfunction genBracelets(t, p, r, u, v, rs) {\n\t\t\tif (t - 1 > (n - r) / 2 + r) {\n\t\t\t\tif (a[t - 1] > a[n - t + 2 + r]) {\n\t\t\t\t\trs = false;\n\t\t\t\t} else if (a[t - 1] < a[n - t + 2 + r]) {\n\t\t\t\t\trs = true;\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (t > n) {\n\t\t\t\tif (!rs && n % p === 0) {\n\t\t\t\t\t_receive_1(a.slice(1));\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\ta[t] = a[t - p];\n\t\t\t\tv = a[t] === a[1] ? v + 1 : 0;\n\t\t\t\tif (u === -1 && a[t - 1] !== a[1]) {\n\t\t\t\t\tu = r = t - 2;\n\t\t\t\t}\n\t\t\t\tif (u === -1 || t !== n || a[n] !== a[1]) {\n\t\t\t\t\tif (u === v) {\n\t\t\t\t\t\tlet rev = checkRev(t, u);\n\t\t\t\t\t\tif (rev !== -1) {\n\t\t\t\t\t\t\tgenBracelets(t + 1, p, rev ? t : r, u, v, rev ? false : rs);\n\t\t\t\t\t\t}\n\t\t\t\t\t} else {\n\t\t\t\t\t\tgenBracelets(t + 1, p, r, u, v, rs);\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\tfor (let j = a[t - p] + 1; j < k; j++) {\n\t\t\t\t\ta[t] = j;\n\t\t\t\t\tif (t === 1) {\n\t\t\t\t\t\t/* Errata: https://www.socs.uoguelph.ca/~sawada/pub.html */\n\t\t\t\t\t\tgenBracelets(t + 1, t, 1, 1, 1, rs);\n\t\t\t\t\t} {\n\t\t\t\t\t\tgenBracelets(t + 1, t , r, u, 0, rs);\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\twhile (++i < n) {\n\t\t\ta[i] = 0;\n\t\t}\n\t\treturn genBracelets(1, 1, 1, -1, 0, false);\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "catalanStrings",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _catalanStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tcatalanStringsDo(n, k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "catalanStrings",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _catalanStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\tcatalanStringsDo(n, k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "catalanStringsDo",
  ["n", "k", "receive/1"],
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _k, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_word, _plusSign_2(_index, 1n)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_k, 2n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_word, _index, 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(
                    _plusSign_2(_at_2(_word, _plusSign_2(_index, 1n)), _k),
                    1n,
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "receive/1"]),
  "{ :n :k :receive/1 |\n\t\tlet word = List(n, 0);\n\t\tlet focus = (n + 1).iota;\n\t\tlet start = List(n, 0);\n\t\treceive(word);\n\t\t{ focus[1] < n }.whileTrue {\n\t\t\tlet index = focus[1];\n\t\t\tfocus[1] := 1;\n\t\t\t(word[index] = start[index]).if {\n\t\t\t\t(word[index] = 1 & { word[index + 1] = 0 & { k = 2 } }).if {\n\t\t\t\t\tword[index] := 0\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index + 1] + k - 1\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(word[index] = 2 & { start[index] = 1 }).if {\n\t\t\t\t\tword[index] := word[index] - 2\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index] - 1\n\t\t\t\t}\n\t\t\t};\n\t\t\treceive(word);\n\t\t\t((word[index] + start[index]) = 1).ifTrue {\n\t\t\t\tfocus[index] := focus[index + 1];\n\t\t\t\tfocus[index + 1] := index + 1;\n\t\t\t\tstart[index] := word[index]\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "catalanStringsDo",
  ["n", "k", "receive/1"],
  sl.annotateFunction(function (_n, _k, _receive_1) {
    sl.splArityCheck(
      _receive_1,
      1,
      "Block definition: _n, _k, _receive_1",
    ); /* Statements */
    let _word = _List_2(_n, 0n);
    let _focus = _iota_1(_plusSign_2(_n, 1n));
    let _start = _List_2(_n, 0n);
    _receive_1(_word);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_at_2(_focus, 1n), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _index = _at_2(_focus, 1n);
        _putInPlace_3(_focus, 1n, 1n);
        _if_3(
          _equalsSign_2(_at_2(_word, _index), _at_2(_start, _index)),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 1n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ampersand_2(
                    _equalsSign_2(_at_2(_word, _plusSign_2(_index, 1n)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _equalsSign_2(_k, 2n);
                    }, []),
                  );
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(_word, _index, 0n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(
                    _plusSign_2(_at_2(_word, _plusSign_2(_index, 1n)), _k),
                    1n,
                  ),
                );
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _ampersand_2(
                _equalsSign_2(_at_2(_word, _index), 2n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _equalsSign_2(_at_2(_start, _index), 1n);
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 2n),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _putInPlace_3(
                  _word,
                  _index,
                  _hyphenMinus_2(_at_2(_word, _index), 1n),
                );
              }, []),
            );
          }, []),
        );
        _receive_1(_word);
        return _ifTrue_2(
          _equalsSign_2(
            _plusSign_2(_at_2(_word, _index), _at_2(_start, _index)),
            1n,
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(
              _focus,
              _index,
              _at_2(_focus, _plusSign_2(_index, 1n)),
            );
            _putInPlace_3(
              _focus,
              _plusSign_2(_index, 1n),
              _plusSign_2(_index, 1n),
            );
            return _putInPlace_3(_start, _index, _at_2(_word, _index));
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "receive/1"]),
  "{ :n :k :receive/1 |\n\t\tlet word = List(n, 0);\n\t\tlet focus = (n + 1).iota;\n\t\tlet start = List(n, 0);\n\t\treceive(word);\n\t\t{ focus[1] < n }.whileTrue {\n\t\t\tlet index = focus[1];\n\t\t\tfocus[1] := 1;\n\t\t\t(word[index] = start[index]).if {\n\t\t\t\t(word[index] = 1 & { word[index + 1] = 0 & { k = 2 } }).if {\n\t\t\t\t\tword[index] := 0\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index + 1] + k - 1\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(word[index] = 2 & { start[index] = 1 }).if {\n\t\t\t\t\tword[index] := word[index] - 2\n\t\t\t\t} {\n\t\t\t\t\tword[index] := word[index] - 1\n\t\t\t\t}\n\t\t\t};\n\t\t\treceive(word);\n\t\t\t((word[index] + start[index]) = 1).ifTrue {\n\t\t\t\tfocus[index] := focus[index + 1];\n\t\t\t\tfocus[index + 1] := index + 1;\n\t\t\t\tstart[index] := word[index]\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "eulerianNumber",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _m),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _i),
            _binomial_2(_plusSign_2(_n, 1n), _i),
          ),
          _circumflexAccent_2(_hyphenMinus_2(_plusSign_2(_m, 1n), _i), _n),
        );
      }, ["i"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(m).sum { :i |\n\t\t\t(-1L ^ i)\n\t\t\t*\n\t\t\tbinomial(n + 1L, i)\n\t\t\t*\n\t\t\t((m + 1L - i) ^ n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "eulerianNumber",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _m),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _i),
            _binomial_2(_plusSign_2(_n, 1n), _i),
          ),
          _circumflexAccent_2(_hyphenMinus_2(_plusSign_2(_m, 1n), _i), _n),
        );
      }, ["i"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(m).sum { :i |\n\t\t\t(-1L ^ i)\n\t\t\t*\n\t\t\tbinomial(n + 1L, i)\n\t\t\t*\n\t\t\t((m + 1L - i) ^ n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "eulerianNumberSecondOrder",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, _m)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _plusSign_2(_n, _k)),
            _binomial_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _k),
          ),
          _stirlingS1_2(
            _plusSign_2(
              _hyphenMinus_2(_hyphenMinus_2(_asterisk_2(2n, _n), _m), _k),
              1n,
            ),
            _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _m), _k), 1n),
          ),
        );
      }, ["k"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(n - m).sum { :k |\n\t\t\t(-1L ^ (n + k))\n\t\t\t*\n\t\t\tbinomial(2L * n + 1L, k)\n\t\t\t*\n\t\t\tstirlingS1(2L * n - m - k + 1L, n - m - k + 1L)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "eulerianNumberSecondOrder",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _sum_2(
      _to_2(0n, _hyphenMinus_2(_n, _m)),
      sl.annotateFunction(function (_k) {
        /* Statements */
        return _asterisk_2(
          _asterisk_2(
            _circumflexAccent_2(-1n, _plusSign_2(_n, _k)),
            _binomial_2(_plusSign_2(_asterisk_2(2n, _n), 1n), _k),
          ),
          _stirlingS1_2(
            _plusSign_2(
              _hyphenMinus_2(_hyphenMinus_2(_asterisk_2(2n, _n), _m), _k),
              1n,
            ),
            _plusSign_2(_hyphenMinus_2(_hyphenMinus_2(_n, _m), _k), 1n),
          ),
        );
      }, ["k"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\t0L.to(n - m).sum { :k |\n\t\t\t(-1L ^ (n + k))\n\t\t\t*\n\t\t\tbinomial(2L * n + 1L, k)\n\t\t\t*\n\t\t\tstirlingS1(2L * n - m - k + 1L, n - m - k + 1L)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "fibonacciFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_allButFirst_1(_fibonacciSequence_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.fibonacciSequence.allButFirst.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "fibonacciFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _product_1(_allButFirst_1(_fibonacciSequence_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\tself.fibonacciSequence.allButFirst.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "gaussFactorial",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _m),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(_gcd_2(_i, _n), 1n);
        }, ["i"]),
      ),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\t1L.to(m).select { :i |\n\t\t\tgcd(i, n) = 1\n\t\t}.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "gaussFactorial",
  ["m", "n"],
  sl.annotateFunction(function (_m, _n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _m),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _equalsSign_2(_gcd_2(_i, _n), 1n);
        }, ["i"]),
      ),
    );
  }, ["m", "n"]),
  "{ :m :n |\n\t\t1L.to(m).select { :i |\n\t\t\tgcd(i, n) = 1\n\t\t}.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "gaussFactorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isCoprime_2(_n, _i);
        }, ["i"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).select { :i |\n\t\t\tn.isCoprime(i)\n\t\t}.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "gaussFactorial",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _product_1(
      _select_2(
        _to_2(1n, _n),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isCoprime_2(_n, _i);
        }, ["i"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t1L.to(n).select { :i |\n\t\t\tn.isCoprime(i)\n\t\t}.product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "hyperfactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _one = _one_1(_self);
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_1(
          _collect_2(
            _to_2(_one, _self),
            sl.annotateFunction(function (_k) {
              /* Statements */
              return _circumflexAccent_2(_k, _k);
            }, ["k"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "hyperfactorial");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet one = self.one;\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tone.to(self).collect { :k |\n\t\t\t\tk ^ k\n\t\t\t}.product\n\t\t} {\n\t\t\tself.unimplementedCase('hyperfactorial')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "hyperfactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _one = _one_1(_self);
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_1(
          _collect_2(
            _to_2(_one, _self),
            sl.annotateFunction(function (_k) {
              /* Statements */
              return _circumflexAccent_2(_k, _k);
            }, ["k"]),
          ),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _unimplementedCase_2(_self, "hyperfactorial");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet one = self.one;\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tone.to(self).collect { :k |\n\t\t\t\tk ^ k\n\t\t\t}.product\n\t\t} {\n\t\t\tself.unimplementedCase('hyperfactorial')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "integerDoubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _integerDoubleFactorial_1(_plusSign_2(_self, 2n)),
              _plusSign_2(_self, 2n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "@integerDoubleFactorial: negative even");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _max_2(_self, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _self,
              _integerDoubleFactorial_1(_hyphenMinus_2(_self, 2n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.if {\n\t\t\tself.isOdd.if {\n\t\t\t\t(self + 2L).integerDoubleFactorial / (self + 2L)\n\t\t\t} {\n\t\t\t\tself.error('@integerDoubleFactorial: negative even')\n\t\t\t}\n\t\t} {\n\t\t\t(self <= 3L).if {\n\t\t\t\tself.max(1L)\n\t\t\t} {\n\t\t\t\tself * (self - 2L).integerDoubleFactorial\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "integerDoubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isOdd_1(_self),
          sl.annotateFunction(function () {
            /* Statements */
            return _solidus_2(
              _integerDoubleFactorial_1(_plusSign_2(_self, 2n)),
              _plusSign_2(_self, 2n),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _error_2(_self, "@integerDoubleFactorial: negative even");
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(_self, 3n),
          sl.annotateFunction(function () {
            /* Statements */
            return _max_2(_self, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _asterisk_2(
              _self,
              _integerDoubleFactorial_1(_hyphenMinus_2(_self, 2n)),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.if {\n\t\t\tself.isOdd.if {\n\t\t\t\t(self + 2L).integerDoubleFactorial / (self + 2L)\n\t\t\t} {\n\t\t\t\tself.error('@integerDoubleFactorial: negative even')\n\t\t\t}\n\t\t} {\n\t\t\t(self <= 3L).if {\n\t\t\t\tself.max(1L)\n\t\t\t} {\n\t\t\t\tself * (self - 2L).integerDoubleFactorial\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "integerFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "integerFactorial: not valid for negative integers",
        );
      }, []),
    );
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = 1n;
        _toDo_3(
          1n,
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _answer = _asterisk_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.ifTrue {\n\t\t\tself.error('integerFactorial: not valid for negative integers')\n\t\t};\n\t\t(self <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet answer = 1L;\n\t\t\t1L.toDo(self) { :each |\n\t\t\t\tanswer := answer * each\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "integerFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _isNegative_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(
          _self,
          "integerFactorial: not valid for negative integers",
        );
      }, []),
    );
    return _if_3(
      _lessThanSignEqualsSign_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _answer = 1n;
        _toDo_3(
          1n,
          _self,
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _answer = _asterisk_2(_answer, _each);
          }, ["each"]),
        );
        return _answer;
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNegative.ifTrue {\n\t\t\tself.error('integerFactorial: not valid for negative integers')\n\t\t};\n\t\t(self <= 1L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet answer = 1L;\n\t\t\t1L.toDo(self) { :each |\n\t\t\t\tanswer := answer * each\n\t\t\t};\n\t\t\tanswer\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "involutionNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _L_1(
      _sum_2(
        _to_2(0n, _solidusSolidus_2(_n, 2n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
            _integerBinomial_2(_n, _asterisk_2(2n, _k)),
          );
        }, ["k"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t0L.to(n // 2L).sum { :k |\n\t\t\t((2L * k) - 1L).doubleFactorial * integerBinomial(n, 2L * k)\n\t\t}.L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "involutionNumber",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _L_1(
      _sum_2(
        _to_2(0n, _solidusSolidus_2(_n, 2n)),
        sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(
            _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
            _integerBinomial_2(_n, _asterisk_2(2n, _k)),
          );
        }, ["k"]),
      ),
    );
  }, ["n"]),
  "{ :n |\n\t\t0L.to(n // 2L).sum { :k |\n\t\t\t((2L * k) - 1L).doubleFactorial * integerBinomial(n, 2L * k)\n\t\t}.L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "kempnerFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = 1n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_exclamationMark_1(_m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
  "{ :n |\n\t\tlet m = 1L;\n\t\t{\n\t\t\tm.!.divisible(n)\n\t\t}.whileFalse {\n\t\t\tm := m + 1L\n\t\t};\n\t\tm\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "kempnerFunction",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _m = 1n;
    _whileFalse_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _divisible_2(_exclamationMark_1(_m), _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _m = _plusSign_2(_m, 1n);
      }, []),
    );
    return _m;
  }, ["n"]),
  "{ :n |\n\t\tlet m = 1L;\n\t\t{\n\t\t\tm.!.divisible(n)\n\t\t}.whileFalse {\n\t\t\tm := m + 1L\n\t\t};\n\t\tm\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "motzkinWords",
  ["t", "s"],
  sl.annotateFunction(function (_t, _s) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_s, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_t, 1n)];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = [];
        _motzkinWordsDo_3(
          _t,
          _s,
          sl.annotateFunction(function (_b) {
            /* Statements */
            return _addInPlace_2(_r, _copy_1(_b));
          }, ["b"]),
        );
        return _r;
      }, []),
    );
  }, ["t", "s"]),
  "{ :t :s |\n\t\t(s = 0).if {\n\t\t\t[List(t, 1)]\n\t\t} {\n\t\t\tlet r = [];\n\t\t\tmotzkinWordsDo(t, s) { :b |\n\t\t\t\tr.add!(b.copy)\n\t\t\t};\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "motzkinWords",
  ["t", "s"],
  sl.annotateFunction(function (_t, _s) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_s, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return [_List_2(_t, 1n)];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _r = [];
        _motzkinWordsDo_3(
          _t,
          _s,
          sl.annotateFunction(function (_b) {
            /* Statements */
            return _addInPlace_2(_r, _copy_1(_b));
          }, ["b"]),
        );
        return _r;
      }, []),
    );
  }, ["t", "s"]),
  "{ :t :s |\n\t\t(s = 0).if {\n\t\t\t[List(t, 1)]\n\t\t} {\n\t\t\tlet r = [];\n\t\t\tmotzkinWordsDo(t, s) { :b |\n\t\t\t\tr.add!(b.copy)\n\t\t\t};\n\t\t\tr\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "motzkinWordsDo",
  ["t", "s", "visit/1"],
  sl.annotateFunction(function (_t, _s, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _t, _s, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_asterisk_2(2n, _s), _t);
    let _b = _plusSignPlusSign_2(
      _plusSignPlusSign_2(_List_2(_s, 2n), _List_2(_t, 1n)),
      _List_2(_s, 0n),
    );
    let _x = _hyphenMinus_2(_n, 1n);
    let _y = _plusSign_2(_plusSign_2(_t, _s), 1n);
    let _z = _plusSign_2(_s, 1n);
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _lessThanSign_2(_x, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_b, _x), 2n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = null;
        let _q = _at_2(_b, _hyphenMinus_2(_x, 1n));
        let _r = _at_2(_b, _x);
        _ifTrue_2(
          _lessThanSignEqualsSign_2(_plusSign_2(_x, 1n), _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _p = _at_2(_b, _plusSign_2(_x, 1n));
          }, []),
        );
        _putInPlace_3(_b, _x, _at_2(_b, _hyphenMinus_2(_x, 1n)));
        _putInPlace_3(_b, _y, _at_2(_b, _hyphenMinus_2(_y, 1n)));
        _ifTrue_2(
          _greaterThanSign_2(_z, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_b, _z, _at_2(_b, _hyphenMinus_2(_z, 1n)));
          }, []),
        );
        _putInPlace_3(_b, 1n, _r);
        _y = _plusSign_2(_y, 1n);
        _z = _plusSign_2(_z, 1n);
        _x = _plusSign_2(_x, 1n);
        _if_3(
          _equalsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(
                _hyphenMinus_2(_z, 2n),
                _hyphenMinus_2(_x, _y),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, 1n, 2n);
                _putInPlace_3(_b, 2n, 0n);
                _putInPlace_3(_b, _x, _r);
                _z = 2n;
                _y = 2n;
                return _x = 3n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _plusSign_2(_x, 1n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSignEqualsSign_2(_q, _at_2(_b, _x));
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, _x, 2n);
                _putInPlace_3(_b, _hyphenMinus_2(_x, 1n), 1n);
                _putInPlace_3(_b, 1n, 1n);
                return _z = 1n;
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_at_2(_b, 2n), _at_2(_b, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            _z = 1n;
            _y = 2n;
            return _x = 2n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["t", "s", "visit/1"]),
  "{ :t :s :visit/1 |\n\t\tlet n = (2 * s) + t;\n\t\tlet b = List(s, 2) ++ List(t, 1) ++ List(s, 0);\n\t\tlet x = n - 1;\n\t\tlet y = t + s + 1;\n\t\tlet z = s + 1;\n\t\tvisit(b);\n\t\t{ x < (n - 1) | { b[x] < 2 } }.whileTrue {\n\t\t\tlet p = nil;\n\t\t\tlet q = b[x - 1];\n\t\t\tlet r = b[x];\n\t\t\t((x + 1) <= n).ifTrue {\n\t\t\t\tp := b[x + 1]\n\t\t\t};\n\t\t\tb[x] := b[x - 1];\n\t\t\tb[y] := b[y - 1];\n\t\t\t(z > 1).ifTrue {\n\t\t\t\tb[z] := b[z - 1]\n\t\t\t};\n\t\t\tb[1] := r;\n\t\t\ty := y + 1;\n\t\t\tz := z + 1;\n\t\t\tx := x + 1;\n\t\t\t(p = 0).if {\n\t\t\t\t((z - 2) > (x - y)).if {\n\t\t\t\t\tb[1] := 2;\n\t\t\t\t\tb[2] := 0;\n\t\t\t\t\tb[x] := r;\n\t\t\t\t\tz := 2;\n\t\t\t\t\ty := 2;\n\t\t\t\t\tx := 3\n\t\t\t\t} {\n\t\t\t\t\tx := x + 1\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(x <= n & { q >= b[x] }).ifTrue {\n\t\t\t\t\tb[x] := 2;\n\t\t\t\t\tb[x - 1] := 1;\n\t\t\t\t\tb[1] := 1;\n\t\t\t\t\tz := 1\n\t\t\t\t}\n\t\t\t};\n\t\t\t(b[2] > b[1]).ifTrue {\n\t\t\t\tz := 1;\n\t\t\t\ty := 2;\n\t\t\t\tx := 2\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "motzkinWordsDo",
  ["t", "s", "visit/1"],
  sl.annotateFunction(function (_t, _s, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _t, _s, _visit_1",
    ); /* Statements */
    let _n = _plusSign_2(_asterisk_2(2n, _s), _t);
    let _b = _plusSignPlusSign_2(
      _plusSignPlusSign_2(_List_2(_s, 2n), _List_2(_t, 1n)),
      _List_2(_s, 0n),
    );
    let _x = _hyphenMinus_2(_n, 1n);
    let _y = _plusSign_2(_plusSign_2(_t, _s), 1n);
    let _z = _plusSign_2(_s, 1n);
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _verticalLine_2(
          _lessThanSign_2(_x, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSign_2(_at_2(_b, _x), 2n);
          }, []),
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _p = null;
        let _q = _at_2(_b, _hyphenMinus_2(_x, 1n));
        let _r = _at_2(_b, _x);
        _ifTrue_2(
          _lessThanSignEqualsSign_2(_plusSign_2(_x, 1n), _n),
          sl.annotateFunction(function () {
            /* Statements */
            return _p = _at_2(_b, _plusSign_2(_x, 1n));
          }, []),
        );
        _putInPlace_3(_b, _x, _at_2(_b, _hyphenMinus_2(_x, 1n)));
        _putInPlace_3(_b, _y, _at_2(_b, _hyphenMinus_2(_y, 1n)));
        _ifTrue_2(
          _greaterThanSign_2(_z, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_b, _z, _at_2(_b, _hyphenMinus_2(_z, 1n)));
          }, []),
        );
        _putInPlace_3(_b, 1n, _r);
        _y = _plusSign_2(_y, 1n);
        _z = _plusSign_2(_z, 1n);
        _x = _plusSign_2(_x, 1n);
        _if_3(
          _equalsSign_2(_p, 0n),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSign_2(
                _hyphenMinus_2(_z, 2n),
                _hyphenMinus_2(_x, _y),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, 1n, 2n);
                _putInPlace_3(_b, 2n, 0n);
                _putInPlace_3(_b, _x, _r);
                _z = 2n;
                _y = 2n;
                return _x = 3n;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _plusSign_2(_x, 1n);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _ampersand_2(
                _lessThanSignEqualsSign_2(_x, _n),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _greaterThanSignEqualsSign_2(_q, _at_2(_b, _x));
                }, []),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, _x, 2n);
                _putInPlace_3(_b, _hyphenMinus_2(_x, 1n), 1n);
                _putInPlace_3(_b, 1n, 1n);
                return _z = 1n;
              }, []),
            );
          }, []),
        );
        _ifTrue_2(
          _greaterThanSign_2(_at_2(_b, 2n), _at_2(_b, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            _z = 1n;
            _y = 2n;
            return _x = 2n;
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["t", "s", "visit/1"]),
  "{ :t :s :visit/1 |\n\t\tlet n = (2 * s) + t;\n\t\tlet b = List(s, 2) ++ List(t, 1) ++ List(s, 0);\n\t\tlet x = n - 1;\n\t\tlet y = t + s + 1;\n\t\tlet z = s + 1;\n\t\tvisit(b);\n\t\t{ x < (n - 1) | { b[x] < 2 } }.whileTrue {\n\t\t\tlet p = nil;\n\t\t\tlet q = b[x - 1];\n\t\t\tlet r = b[x];\n\t\t\t((x + 1) <= n).ifTrue {\n\t\t\t\tp := b[x + 1]\n\t\t\t};\n\t\t\tb[x] := b[x - 1];\n\t\t\tb[y] := b[y - 1];\n\t\t\t(z > 1).ifTrue {\n\t\t\t\tb[z] := b[z - 1]\n\t\t\t};\n\t\t\tb[1] := r;\n\t\t\ty := y + 1;\n\t\t\tz := z + 1;\n\t\t\tx := x + 1;\n\t\t\t(p = 0).if {\n\t\t\t\t((z - 2) > (x - y)).if {\n\t\t\t\t\tb[1] := 2;\n\t\t\t\t\tb[2] := 0;\n\t\t\t\t\tb[x] := r;\n\t\t\t\t\tz := 2;\n\t\t\t\t\ty := 2;\n\t\t\t\t\tx := 3\n\t\t\t\t} {\n\t\t\t\t\tx := x + 1\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(x <= n & { q >= b[x] }).ifTrue {\n\t\t\t\t\tb[x] := 2;\n\t\t\t\t\tb[x - 1] := 1;\n\t\t\t\t\tb[1] := 1;\n\t\t\t\t\tz := 1\n\t\t\t\t}\n\t\t\t};\n\t\t\t(b[2] > b[1]).ifTrue {\n\t\t\t\tz := 1;\n\t\t\t\ty := 2;\n\t\t\t\tx := 2\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "necklaceCount",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isList_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_k, 1n);
        let _m = _at_2(__SplVar1, 1n);
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_n),
            sl.annotateFunction(function (_d) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _eulerPhi_1(_d),
                  _stirlingS2_2(_solidusSolidus_2(_n, _d), _m),
                ),
                _factorial_1(_m),
              );
            }, ["d"]),
          ),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _divisors_1(_n),
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
              _n,
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isList.if {\n\t\t\tlet [m] = k;\n\t\t\tn.divisors.sum { :d |\n\t\t\t\td.eulerPhi * stirlingS2(n // d, m) * m.factorial\n\t\t\t} // n\n\t\t} {\n\t\t\tn.divisors.sum { :d |\n\t\t\t\td.eulerPhi * (k ^ (n // d)) / n\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "necklaceCount",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _isList_1(_k),
      sl.annotateFunction(function () {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2(_k, 1n);
        let _m = _at_2(__SplVar1, 1n);
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_n),
            sl.annotateFunction(function (_d) {
              /* Statements */
              return _asterisk_2(
                _asterisk_2(
                  _eulerPhi_1(_d),
                  _stirlingS2_2(_solidusSolidus_2(_n, _d), _m),
                ),
                _factorial_1(_m),
              );
            }, ["d"]),
          ),
          _n,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _sum_2(
          _divisors_1(_n),
          sl.annotateFunction(function (_d) {
            /* Statements */
            return _solidus_2(
              _asterisk_2(
                _eulerPhi_1(_d),
                _circumflexAccent_2(_k, _solidusSolidus_2(_n, _d)),
              ),
              _n,
            );
          }, ["d"]),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\tk.isList.if {\n\t\t\tlet [m] = k;\n\t\t\tn.divisors.sum { :d |\n\t\t\t\td.eulerPhi * stirlingS2(n // d, m) * m.factorial\n\t\t\t} // n\n\t\t} {\n\t\t\tn.divisors.sum { :d |\n\t\t\t\td.eulerPhi * (k ^ (n // d)) / n\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "necklaces",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    _n = _SmallInteger_1(_n);
    _k = _SmallInteger_1(_k);
    return _uncheckedNecklaces_2(_n, _k);
  }, ["n", "k"]),
  "{ :n SmallInteger :k SmallInteger |\n\t\tuncheckedNecklaces(n, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "necklaces",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    _n = _SmallInteger_1(_n);
    _k = _SmallInteger_1(_k);
    return _uncheckedNecklaces_2(_n, _k);
  }, ["n", "k"]),
  "{ :n SmallInteger :k SmallInteger |\n\t\tuncheckedNecklaces(n, k)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "uncheckedNecklaces",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Primitive */
    function fkm(n, k) {
      let necklaces = [];
      let a = [];
      let i = -1;
      let j = null;
      while (++i < n) {
        a[i] = 0;
      }
      necklaces.push(a.slice());
      while (1) {
        i = n;
        while (--i >= 0) {
          if (a[i] < k - 1) {
            break;
          }
        }
        if (i < 0) {
          break;
        }
        a[j = i++]++;
        while (++j < n) {
          a[j] = a[j % i];
        }
        if (n % i === 0) {
          necklaces.push(a.slice());
        }
      }
      return necklaces;
    }
    return fkm(_n, _k);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* https://www.jasondavies.com/necklaces/necklaces.js */\n\t\t<primitive:\n\t\tfunction fkm(n, k) {\n\t\t\tlet necklaces = [];\n\t\t\tlet a = [];\n\t\t\tlet i = -1;\n\t\t\tlet j = null;\n\t\t\twhile (++i < n) {\n\t\t\t\ta[i] = 0;\n\t\t\t}\n\t\t\tnecklaces.push(a.slice());\n\t\t\twhile (1) {\n\t\t\t\ti = n;\n\t\t\t\twhile (--i >= 0) {\n\t\t\t\t\tif (a[i] < k - 1) {\n\t\t\t\t\t\tbreak;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\tif (i < 0) {\n\t\t\t\t\tbreak;\n\t\t\t\t}\n\t\t\t\ta[j = i++]++;\n\t\t\t\twhile (++j < n) {\n\t\t\t\t\ta[j] = a[j % i];\n\t\t\t\t}\n\t\t\t\tif (n % i === 0) {\n\t\t\t\t\tnecklaces.push(a.slice());\n\t\t\t\t}\n\t\t\t}\n\t\t\treturn necklaces;\n\t\t};\n\t\treturn fkm(_n, _k)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "uncheckedNecklaces",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Primitive */
    function fkm(n, k) {
      let necklaces = [];
      let a = [];
      let i = -1;
      let j = null;
      while (++i < n) {
        a[i] = 0;
      }
      necklaces.push(a.slice());
      while (1) {
        i = n;
        while (--i >= 0) {
          if (a[i] < k - 1) {
            break;
          }
        }
        if (i < 0) {
          break;
        }
        a[j = i++]++;
        while (++j < n) {
          a[j] = a[j % i];
        }
        if (n % i === 0) {
          necklaces.push(a.slice());
        }
      }
      return necklaces;
    }
    return fkm(_n, _k);
  }, ["n", "k"]),
  "{ :n :k |\n\t\t/* https://www.jasondavies.com/necklaces/necklaces.js */\n\t\t<primitive:\n\t\tfunction fkm(n, k) {\n\t\t\tlet necklaces = [];\n\t\t\tlet a = [];\n\t\t\tlet i = -1;\n\t\t\tlet j = null;\n\t\t\twhile (++i < n) {\n\t\t\t\ta[i] = 0;\n\t\t\t}\n\t\t\tnecklaces.push(a.slice());\n\t\t\twhile (1) {\n\t\t\t\ti = n;\n\t\t\t\twhile (--i >= 0) {\n\t\t\t\t\tif (a[i] < k - 1) {\n\t\t\t\t\t\tbreak;\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t\tif (i < 0) {\n\t\t\t\t\tbreak;\n\t\t\t\t}\n\t\t\t\ta[j = i++]++;\n\t\t\t\twhile (++j < n) {\n\t\t\t\t\ta[j] = a[j % i];\n\t\t\t\t}\n\t\t\t\tif (n % i === 0) {\n\t\t\t\t\tnecklaces.push(a.slice());\n\t\t\t\t}\n\t\t\t}\n\t\t\treturn necklaces;\n\t\t};\n\t\treturn fkm(_n, _k)\n\t\t>\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "polygonalNumber",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _solidusSolidus_2(
        _asterisk_2(
          _n,
          _plusSign_2(
            _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
            4n,
          ),
        ),
        2n,
      );
    }, ["n"]);
  }, ["r"]),
  "{ :r |\n\t\t{ :n |\n\t\t\tn * (n * (r - 2L) - r + 4L) // 2L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "polygonalNumber",
  ["r"],
  sl.annotateFunction(function (_r) {
    /* Statements */
    return sl.annotateFunction(function (_n) {
      /* Statements */
      return _solidusSolidus_2(
        _asterisk_2(
          _n,
          _plusSign_2(
            _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
            4n,
          ),
        ),
        2n,
      );
    }, ["n"]);
  }, ["r"]),
  "{ :r |\n\t\t{ :n |\n\t\t\tn * (n * (r - 2L) - r + 4L) // 2L\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "polygonalNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _asterisk_2(
        _n,
        _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
          4n,
        ),
      ),
      2n,
    );
  }, ["r", "n"]),
  "{ :r :n |\n\t\tn * (n * (r - 2L) - r + 4L) // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "polygonalNumber",
  ["r", "n"],
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _asterisk_2(
        _n,
        _plusSign_2(
          _hyphenMinus_2(_asterisk_2(_n, _hyphenMinus_2(_r, 2n)), _r),
          4n,
        ),
      ),
      2n,
    );
  }, ["r", "n"]),
  "{ :r :n |\n\t\tn * (n * (r - 2L) - r + 4L) // 2L\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "restrictedGrowthStrings",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.restrictedGrowthStringsDo { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "restrictedGrowthStrings",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.restrictedGrowthStringsDo { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "restrictedGrowthStrings",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\trestrictedGrowthStringsDo(n, k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "restrictedGrowthStrings",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _answer = [];
    _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["n", "k"]),
  "{ :n :k |\n\t\tlet answer = [];\n\t\trestrictedGrowthStringsDo(n, k) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "restrictedGrowthStringsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_at_2(_a, _c), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _c = _hyphenMinus_2(_c, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _r = false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
            _toDo_3(
              _plusSign_2(_c, 1n),
              _n,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _putInPlace_3(_a, _i, 1n);
                return _putInPlace_3(
                  _b,
                  _i,
                  _max_2(
                    _at_2(_a, _hyphenMinus_2(_i, 1n)),
                    _at_2(_b, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\t/* https://github.com/gstamatelat/partitions-enumeration/blob/master/v.cpp */\n\t\tlet a = List(n, 1);\n\t\tlet b = List(n, 1);\n\t\tlet r = true;\n\t\tf(a);\n\t\t{ r }.whileTrue {\n\t\t\tlet c = n;\n\t\t\t{ a[c] = n | { a[c] > b[c] } }.whileTrue {\n\t\t\t\tc := c - 1\n\t\t\t};\n\t\t\t(c = 1).if {\n\t\t\t\tr := false\n\t\t\t} {\n\t\t\t\ta[c] := a[c] + 1;\n\t\t\t\t(c + 1).toDo(n) { :i |\n\t\t\t\t\ta[i] := 1;\n\t\t\t\t\tb[i] := max(a[i - 1], b[i - 1])\n\t\t\t\t};\n\t\t\t\tf(a)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "restrictedGrowthStringsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _c = _n;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _verticalLine_2(
              _equalsSign_2(_at_2(_a, _c), _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _c = _hyphenMinus_2(_c, 1n);
          }, []),
        );
        return _if_3(
          _equalsSign_2(_c, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _r = false;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
            _toDo_3(
              _plusSign_2(_c, 1n),
              _n,
              sl.annotateFunction(function (_i) {
                /* Statements */
                _putInPlace_3(_a, _i, 1n);
                return _putInPlace_3(
                  _b,
                  _i,
                  _max_2(
                    _at_2(_a, _hyphenMinus_2(_i, 1n)),
                    _at_2(_b, _hyphenMinus_2(_i, 1n)),
                  ),
                );
              }, ["i"]),
            );
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\t/* https://github.com/gstamatelat/partitions-enumeration/blob/master/v.cpp */\n\t\tlet a = List(n, 1);\n\t\tlet b = List(n, 1);\n\t\tlet r = true;\n\t\tf(a);\n\t\t{ r }.whileTrue {\n\t\t\tlet c = n;\n\t\t\t{ a[c] = n | { a[c] > b[c] } }.whileTrue {\n\t\t\t\tc := c - 1\n\t\t\t};\n\t\t\t(c = 1).if {\n\t\t\t\tr := false\n\t\t\t} {\n\t\t\t\ta[c] := a[c] + 1;\n\t\t\t\t(c + 1).toDo(n) { :i |\n\t\t\t\t\ta[i] := 1;\n\t\t\t\t\tb[i] := max(a[i - 1], b[i - 1])\n\t\t\t\t};\n\t\t\t\tf(a)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "restrictedGrowthStringsDo",
  ["n", "k", "f/1"],
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _n, _k, _f_1",
    ); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    let _m = -1n;
    _downToDo_3(
      _hyphenMinus_2(_n, 1n),
      _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _plusSign_2(_plusSign_2(_hyphenMinus_2(_k, _n), _i), 1n);
        _putInPlace_3(_a, _plusSign_2(_i, 1n), _x);
        return _putInPlace_3(_b, _plusSign_2(_i, 1n), _hyphenMinus_2(_x, 1n));
      }, ["i"]),
    );
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = null;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _r,
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_m, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _equalsSign_2(_at_2(_a, _c), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _hyphenMinus_2(_c, 1n);
              }, []),
            );
            return _if_3(
              _equalsSign_2(_c, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _r = false;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
                _toDo_3(
                  _plusSign_2(_c, 1n),
                  _n,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    _putInPlace_3(_a, _i, 1n);
                    return _putInPlace_3(
                      _b,
                      _i,
                      _max_2(
                        _at_2(_a, _hyphenMinus_2(_i, 1n)),
                        _at_2(_b, _hyphenMinus_2(_i, 1n)),
                      ),
                    );
                  }, ["i"]),
                );
                return _m = _max_2(_at_2(_a, _n), _at_2(_b, _n));
              }, []),
            );
          }, []),
        );
        return _ifNotNil_2(
          _m,
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "f/1"]),
  "{ :n :k :f/1 |\n\t\t/* https://github.com/gstamatelat/partitions-enumeration/blob/master/x.cpp */\n\t\tlet a = List(n, 1);\n\t\tlet b = List(n, 1);\n\t\tlet r = true;\n\t\tlet m = -1;\n\t\t(n - 1).downToDo(n - k + 1) { :i |\n\t\t\tlet x = k - n + i + 1;\n\t\t\ta[i + 1] := x;\n\t\t\tb[i + 1] := x - 1\n\t\t};\n\t\tf(a);\n\t\t{ r }.whileTrue {\n\t\t\tlet m = nil;\n\t\t\t{ r & { m != k } }.whileTrue {\n\t\t\t\tlet c = n;\n\t\t\t\t{ a[c] = k | { a[c] > b[c] } }.whileTrue {\n\t\t\t\t\tc := c - 1\n\t\t\t\t};\n\t\t\t\t(c = 1).if {\n\t\t\t\t\tr := false\n\t\t\t\t} {\n\t\t\t\t\ta[c] := a[c] + 1;\n\t\t\t\t\t(c + 1).toDo(n) { :i |\n\t\t\t\t\t\ta[i] := 1;\n\t\t\t\t\t\tb[i] := max(a[i - 1], b[i - 1])\n\t\t\t\t\t};\n\t\t\t\t\tm := max(a[n], b[n])\n\t\t\t\t}\n\t\t\t};\n\t\t\tm.ifNotNil {\n\t\t\t\tf(a)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "restrictedGrowthStringsDo",
  ["n", "k", "f/1"],
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _n, _k, _f_1",
    ); /* Statements */
    let _a = _List_2(_n, 1n);
    let _b = _List_2(_n, 1n);
    let _r = true;
    let _m = -1n;
    _downToDo_3(
      _hyphenMinus_2(_n, 1n),
      _plusSign_2(_hyphenMinus_2(_n, _k), 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _x = _plusSign_2(_plusSign_2(_hyphenMinus_2(_k, _n), _i), 1n);
        _putInPlace_3(_a, _plusSign_2(_i, 1n), _x);
        return _putInPlace_3(_b, _plusSign_2(_i, 1n), _hyphenMinus_2(_x, 1n));
      }, ["i"]),
    );
    _f_1(_a);
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _r;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _m = null;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _r,
              sl.annotateFunction(function () {
                /* Statements */
                return _exclamationMarkEqualsSign_2(_m, _k);
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _c = _n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _verticalLine_2(
                  _equalsSign_2(_at_2(_a, _c), _k),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSign_2(_at_2(_a, _c), _at_2(_b, _c));
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _c = _hyphenMinus_2(_c, 1n);
              }, []),
            );
            return _if_3(
              _equalsSign_2(_c, 1n),
              sl.annotateFunction(function () {
                /* Statements */
                return _r = false;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_a, _c, _plusSign_2(_at_2(_a, _c), 1n));
                _toDo_3(
                  _plusSign_2(_c, 1n),
                  _n,
                  sl.annotateFunction(function (_i) {
                    /* Statements */
                    _putInPlace_3(_a, _i, 1n);
                    return _putInPlace_3(
                      _b,
                      _i,
                      _max_2(
                        _at_2(_a, _hyphenMinus_2(_i, 1n)),
                        _at_2(_b, _hyphenMinus_2(_i, 1n)),
                      ),
                    );
                  }, ["i"]),
                );
                return _m = _max_2(_at_2(_a, _n), _at_2(_b, _n));
              }, []),
            );
          }, []),
        );
        return _ifNotNil_2(
          _m,
          sl.annotateFunction(function () {
            /* Statements */
            return _f_1(_a);
          }, []),
        );
      }, []),
    );
    return null;
  }, ["n", "k", "f/1"]),
  "{ :n :k :f/1 |\n\t\t/* https://github.com/gstamatelat/partitions-enumeration/blob/master/x.cpp */\n\t\tlet a = List(n, 1);\n\t\tlet b = List(n, 1);\n\t\tlet r = true;\n\t\tlet m = -1;\n\t\t(n - 1).downToDo(n - k + 1) { :i |\n\t\t\tlet x = k - n + i + 1;\n\t\t\ta[i + 1] := x;\n\t\t\tb[i + 1] := x - 1\n\t\t};\n\t\tf(a);\n\t\t{ r }.whileTrue {\n\t\t\tlet m = nil;\n\t\t\t{ r & { m != k } }.whileTrue {\n\t\t\t\tlet c = n;\n\t\t\t\t{ a[c] = k | { a[c] > b[c] } }.whileTrue {\n\t\t\t\t\tc := c - 1\n\t\t\t\t};\n\t\t\t\t(c = 1).if {\n\t\t\t\t\tr := false\n\t\t\t\t} {\n\t\t\t\t\ta[c] := a[c] + 1;\n\t\t\t\t\t(c + 1).toDo(n) { :i |\n\t\t\t\t\t\ta[i] := 1;\n\t\t\t\t\t\tb[i] := max(a[i - 1], b[i - 1])\n\t\t\t\t\t};\n\t\t\t\t\tm := max(a[n], b[n])\n\t\t\t\t}\n\t\t\t};\n\t\t\tm.ifNotNil {\n\t\t\t\tf(a)\n\t\t\t}\n\t\t};\n\t\tnil\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "secondOrderEulerianTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(_to_2(1n, _self), _eulerianNumberSecondOrder_2);
  }, ["self"]),
  "{ :self |\n\t\t1.to(self).triangularArray(\n\t\t\teulerianNumberSecondOrder/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "secondOrderEulerianTriangle",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _triangularArray_2(_to_2(1n, _self), _eulerianNumberSecondOrder_2);
  }, ["self"]),
  "{ :self |\n\t\t1.to(self).triangularArray(\n\t\t\teulerianNumberSecondOrder/2\n\t\t)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "setPartitions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_2(_n, _k), _setPartition_1);
  }, ["n", "k"]),
  "{ :n :k |\n\t\trestrictedGrowthStrings(n, k).collect(setPartition/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "setPartitions",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_2(_n, _k), _setPartition_1);
  }, ["n", "k"]),
  "{ :n :k |\n\t\trestrictedGrowthStrings(n, k).collect(setPartition/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "setPartitions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_1(_n), _setPartition_1);
  }, ["n"]),
  "{ :n |\n\t\trestrictedGrowthStrings(n).collect(setPartition/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "setPartitions",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _collect_2(_restrictedGrowthStrings_1(_n), _setPartition_1);
  }, ["n"]),
  "{ :n |\n\t\trestrictedGrowthStrings(n).collect(setPartition/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "setPartitionsDo",
  ["n", "k", "f/1"],
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _n, _k, _f_1",
    ); /* Statements */
    return _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "k", "f/1"]),
  "{ :n :k :f/1 |\n\t\trestrictedGrowthStringsDo(n, k) { :x |\n\t\t\tf(x.setPartition)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "setPartitionsDo",
  ["n", "k", "f/1"],
  sl.annotateFunction(function (_n, _k, _f_1) {
    sl.splArityCheck(
      _f_1,
      1,
      "Block definition: _n, _k, _f_1",
    ); /* Statements */
    return _restrictedGrowthStringsDo_3(
      _n,
      _k,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "k", "f/1"]),
  "{ :n :k :f/1 |\n\t\trestrictedGrowthStringsDo(n, k) { :x |\n\t\t\tf(x.setPartition)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "setPartitionsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    return _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\trestrictedGrowthStringsDo(n) { :x |\n\t\t\tf(x.setPartition)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "setPartitionsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    return _restrictedGrowthStringsDo_2(
      _n,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _f_1(_setPartition_1(_x));
      }, ["x"]),
    );
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\trestrictedGrowthStringsDo(n) { :x |\n\t\t\tf(x.setPartition)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "stirlingS1",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _stirlingS1_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
              _asterisk_2(
                _hyphenMinus_2(_n, 1n),
                _stirlingS1_2(_hyphenMinus_2(_n, 1n), _k),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 0L).if {\n\t\t\t(n < 1L).boole\n\t\t} {\n\t\t\t(k > n).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tstirlingS1(n - 1L, k - 1L) - ((n - 1L) * stirlingS1(n - 1L, k))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "stirlingS1",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_k, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _boole_1(_lessThanSign_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _greaterThanSign_2(_k, _n),
          sl.annotateFunction(function () {
            /* Statements */
            return 0n;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(
              _stirlingS1_2(_hyphenMinus_2(_n, 1n), _hyphenMinus_2(_k, 1n)),
              _asterisk_2(
                _hyphenMinus_2(_n, 1n),
                _stirlingS1_2(_hyphenMinus_2(_n, 1n), _k),
              ),
            );
          }, []),
        );
      }, []),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(k = 0L).if {\n\t\t\t(n < 1L).boole\n\t\t} {\n\t\t\t(k > n).if {\n\t\t\t\t0L\n\t\t\t} {\n\t\t\t\tstirlingS1(n - 1L, k - 1L) - ((n - 1L) * stirlingS1(n - 1L, k))\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "stirlingS2",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _factorial_1(_k)),
        _sum_2(
          _to_2(0n, _k),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _asterisk_2(
              _asterisk_2(
                _circumflexAccent_2(-1n, _hyphenMinus_2(_k, _i)),
                _binomial_2(_k, _i),
              ),
              _circumflexAccent_2(_i, _n),
            );
          }, ["i"]),
        ),
      ),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(\n\t\t\t(1L / k.factorial) * 0L.to(k).sum { :i |\n\t\t\t\t(-1L ^ (k - i)) * binomial(k, i) * (i ^ n)\n\t\t\t}\n\t\t).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "stirlingS2",
  ["n", "k"],
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    return _round_1(
      _asterisk_2(
        _solidus_2(1n, _factorial_1(_k)),
        _sum_2(
          _to_2(0n, _k),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _asterisk_2(
              _asterisk_2(
                _circumflexAccent_2(-1n, _hyphenMinus_2(_k, _i)),
                _binomial_2(_k, _i),
              ),
              _circumflexAccent_2(_i, _n),
            );
          }, ["i"]),
        ),
      ),
    );
  }, ["n", "k"]),
  "{ :n :k |\n\t\t(\n\t\t\t(1L / k.factorial) * 0L.to(k).sum { :i |\n\t\t\t\t(-1L ^ (k - i)) * binomial(k, i) * (i ^ n)\n\t\t\t}\n\t\t).round\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "wedderburnEtheringtonNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _f_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(_a_1(_k), _a_1(_hyphenMinus_2(_n, _k)));
        }, ["k"]);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_n, 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(1n, _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                _f_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isEven_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _sum_2(
                  _to_2(1n, _hyphenMinus_2(_solidusSolidus_2(_n, 2n), 1n)),
                  _f_1,
                ),
                _solidusSolidus_2(
                  _asterisk_2(
                    _a_1(_solidusSolidus_2(_n, 2n)),
                    _plusSign_2(1n, _a_1(_solidusSolidus_2(_n, 2n))),
                  ),
                  2n,
                ),
              );
            }, []),
          ),
        ]);
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _collect_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _a_1);
  }, ["self"]),
  "{ :self |\n\t\tlet a/1 = { :n |\n\t\t\tlet f = { :k |\n\t\t\t\ta(k) * a(n - k)\n\t\t\t};\n\t\t\t[\n\t\t\t\t{ n < 2L } -> {\n\t\t\t\t\tn\n\t\t\t\t},\n\t\t\t\t{ n.isOdd } -> {\n\t\t\t\t\t1L.to((n - 1L) // 2).sum(f/1)\n\t\t\t\t},\n\t\t\t\t{ n.isEven } -> {\n\t\t\t\t\t1L.to((n // 2L) - 1L).sum(f/1)\n\t\t\t\t\t+\n\t\t\t\t\t(a(n // 2L) * (1L + a(n // 2L)) // 2L)\n\t\t\t\t}\n\t\t\t].which\n\t\t}.memoize(true);\n\t\t0L.to(self - 1L).collect(a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "wedderburnEtheringtonNumbers",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _a_1 = _memoize_2(
      sl.annotateFunction(function (_n) {
        /* Statements */
        let _f_1 = sl.annotateFunction(function (_k) {
          /* Statements */
          return _asterisk_2(_a_1(_k), _a_1(_hyphenMinus_2(_n, _k)));
        }, ["k"]);
        sl.splArityCheck(_f_1, 1, "Initializer: _f_1");
        return _which_1([
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _lessThanSign_2(_n, 2n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _n;
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isOdd_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(1n, _solidusSolidus_2(_hyphenMinus_2(_n, 1n), 2n)),
                _f_1,
              );
            }, []),
          ),
          _hyphenMinusGreaterThanSign_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _isEven_1(_n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _plusSign_2(
                _sum_2(
                  _to_2(1n, _hyphenMinus_2(_solidusSolidus_2(_n, 2n), 1n)),
                  _f_1,
                ),
                _solidusSolidus_2(
                  _asterisk_2(
                    _a_1(_solidusSolidus_2(_n, 2n)),
                    _plusSign_2(1n, _a_1(_solidusSolidus_2(_n, 2n))),
                  ),
                  2n,
                ),
              );
            }, []),
          ),
        ]);
      }, ["n"]),
      true,
    );
    sl.splArityCheck(_a_1, 1, "Initializer: _a_1");
    return _collect_2(_to_2(0n, _hyphenMinus_2(_self, 1n)), _a_1);
  }, ["self"]),
  "{ :self |\n\t\tlet a/1 = { :n |\n\t\t\tlet f = { :k |\n\t\t\t\ta(k) * a(n - k)\n\t\t\t};\n\t\t\t[\n\t\t\t\t{ n < 2L } -> {\n\t\t\t\t\tn\n\t\t\t\t},\n\t\t\t\t{ n.isOdd } -> {\n\t\t\t\t\t1L.to((n - 1L) // 2).sum(f/1)\n\t\t\t\t},\n\t\t\t\t{ n.isEven } -> {\n\t\t\t\t\t1L.to((n // 2L) - 1L).sum(f/1)\n\t\t\t\t\t+\n\t\t\t\t\t(a(n // 2L) * (1L + a(n // 2L)) // 2L)\n\t\t\t\t}\n\t\t\t].which\n\t\t}.memoize(true);\n\t\t0L.to(self - 1L).collect(a/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Combinatorics",
  "doubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerDoubleFactorial_1(_Integer_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _generalisedDoubleFactorial_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self).integerDoubleFactorial\n\t\t} {\n\t\t\tself.generalisedDoubleFactorial\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Combinatorics",
  "exclamationMarkExclamationMark",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isIntegerValuedNumber_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerDoubleFactorial_1(_Integer_1(_self));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _generalisedDoubleFactorial_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isIntegerValuedNumber.if {\n\t\t\tInteger(self).integerDoubleFactorial\n\t\t} {\n\t\t\tself.generalisedDoubleFactorial\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Combinatorics",
  "factorialPower",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _product_1(
      _hyphenMinus_2(_self, _to_2(0n, _hyphenMinus_2(_anInteger, 1n))),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\t(self - 0.to(anInteger - 1)).product\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Combinatorics",
  "lowerChristoffelWord",
  ["self", "m"],
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _x = 1n;
    let _y = 0n;
    let _answer = [0n];
    _toDo_3(
      1n,
      _hyphenMinus_2(_m, 1n),
      sl.annotateFunction(function (_n) {
        /* Statements */
        return _if_3(
          _lessThanSignEqualsSign_2(
            _plusSign_2(_y, 1n),
            _asterisk_2(_self, _x),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, 1n);
            return _y = _plusSign_2(_y, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_answer, 0n);
            return _x = _plusSign_2(_x, 1n);
          }, []),
        );
      }, ["n"]),
    );
    return _answer;
  }, ["self", "m"]),
  "{ :self :m |\n\t\tlet x = 1;\n\t\tlet y = 0;\n\t\tlet answer = [0];\n\t\t1.toDo(m - 1) { :n |\n\t\t\t((y + 1) <= (self * x)).if {\n\t\t\t\tanswer.add!(1);\n\t\t\t\ty := y + 1\n\t\t\t} {\n\t\t\t\tanswer.add!(0);\n\t\t\t\tx := x + 1\n\t\t\t}\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Number",
  "Combinatorics",
  "stirlingsApproximation",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _asterisk_2(
      _sqrt_1(_asterisk_2(_pi_1(2n), _n)),
      _circumflexAccent_2(_solidus_2(_n, _e_1(1n)), _n),
    );
  }, ["n"]),
  "{ :n |\n\t\t(2.pi * n).sqrt * ((n / 1.e) ^ n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "generalisedDoubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _plusSign_2(_self, 2n);
    let _a = _cos_1(_pi_1(_n));
    let _b = _circumflexAccent_2(
      2n,
      _asterisk_2(
        0.25,
        _hyphenMinus_2(_plusSign_2(-3n, _asterisk_2(2n, _n)), _a),
      ),
    );
    let _c = _circumflexAccent_2(
      _pi_1(1n),
      _asterisk_2(0.25, _plusSign_2(-1n, _a)),
    );
    return _asterisk_2(_asterisk_2(_b, _c), _gamma_1(_asterisk_2(_n, 0.5)));
  }, ["self"]),
  "{ :self |\n\t\tlet n = self + 2;\n\t\tlet a = n.pi.cos;\n\t\tlet b = 2 ^ (0.25 * (-3 + (2 * n) - a));\n\t\tlet c = 1.pi ^ (0.25 * (-1 + a));\n\t\tb * c * (n * 0.5).gamma\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Combinatorics",
  "generalisedDoubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _plusSign_2(_self, 2n);
    let _a = _cos_1(_pi_1(_n));
    let _b = _circumflexAccent_2(
      2n,
      _asterisk_2(
        0.25,
        _hyphenMinus_2(_plusSign_2(-3n, _asterisk_2(2n, _n)), _a),
      ),
    );
    let _c = _circumflexAccent_2(
      _pi_1(1n),
      _asterisk_2(0.25, _plusSign_2(-1n, _a)),
    );
    return _asterisk_2(_asterisk_2(_b, _c), _gamma_1(_asterisk_2(_n, 0.5)));
  }, ["self"]),
  "{ :self |\n\t\tlet n = self + 2;\n\t\tlet a = n.pi.cos;\n\t\tlet b = 2 ^ (0.25 * (-3 + (2 * n) - a));\n\t\tlet c = 1.pi ^ (0.25 * (-1 + a));\n\t\tb * c * (n * 0.5).gamma\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Complex",
  "Combinatorics",
  "generalisedDoubleFactorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _plusSign_2(_self, 2n);
    let _a = _cos_1(_pi_1(_n));
    let _b = _circumflexAccent_2(
      2n,
      _asterisk_2(
        0.25,
        _hyphenMinus_2(_plusSign_2(-3n, _asterisk_2(2n, _n)), _a),
      ),
    );
    let _c = _circumflexAccent_2(
      _pi_1(1n),
      _asterisk_2(0.25, _plusSign_2(-1n, _a)),
    );
    return _asterisk_2(_asterisk_2(_b, _c), _gamma_1(_asterisk_2(_n, 0.5)));
  }, ["self"]),
  "{ :self |\n\t\tlet n = self + 2;\n\t\tlet a = n.pi.cos;\n\t\tlet b = 2 ^ (0.25 * (-3 + (2 * n) - a));\n\t\tlet c = 1.pi ^ (0.25 * (-1 + a));\n\t\tb * c * (n * 0.5).gamma\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "factorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerFactorial_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "factorial: see factorialOrGamma");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNonNegativeInteger.if {\n\t\t\tself.integerFactorial\n\t\t} {\n\t\t\tself.error('factorial: see factorialOrGamma')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "factorial",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNonNegativeInteger_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _integerFactorial_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "factorial: see factorialOrGamma");
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isNonNegativeInteger.if {\n\t\t\tself.integerFactorial\n\t\t} {\n\t\t\tself.error('factorial: see factorialOrGamma')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "canonicalSetPartition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _sortOnInPlace_2(_collect_2(_self, _sort_1), _first_1);
  }, ["self"]),
  "{ :self |\n\t\tself.collect(sort/1).sortOn!(first/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isIntegerPartition",
  ["self", "n"],
  sl.annotateFunction(function (_self, _n) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sum_1(_self), _n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _allSatisfy_2(_self, _isPositiveInteger_1),
          sl.annotateFunction(function () {
            /* Statements */
            return _isSortedBy_2(_self, _isGreaterOrEqual_2);
          }, []),
        );
      }, []),
    );
  }, ["self", "n"]),
  "{ :self :n |\n\t\tself.sum = n & {\n\t\t\tself.allSatisfy(isPositiveInteger/1) & {\n\t\t\t\tself.isSortedBy(isGreaterOrEqual/2)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isLukasiewiczWord",
  ["y", "least"],
  sl.annotateFunction(function (_y, _least) {
    /* Statements */
    let _n = _size_1(_y);
    let _w = _caseOf_2(_least, [
      _hyphenMinusGreaterThanSign_2(
        -1n,
        sl.annotateFunction(function () {
          /* Statements */
          return _y;
        }, []),
      ),
      _hyphenMinusGreaterThanSign_2(
        0n,
        sl.annotateFunction(function () {
          /* Statements */
          return _hyphenMinus_2(_y, 1n);
        }, []),
      ),
    ]);
    return _ampersand_2(
      _allSatisfy_2(
        _to_2(1n, _hyphenMinus_2(_n, 1n)),
        sl.annotateFunction(function (_i) {
          /* Statements */
          return _isNonNegative_1(
            _sum_2(
              _to_2(1n, _i),
              sl.annotateFunction(function (_j) {
                /* Statements */
                return _at_2(_y, _j);
              }, ["j"]),
            ),
          );
        }, ["i"]),
      ),
      sl.annotateFunction(function () {
        /* Statements */
        return _isZero_1(_sum_1(_w));
      }, []),
    );
  }, ["y", "least"]),
  "{ :y :least |\n\t\tlet n = y.size;\n\t\tlet w = least.caseOf(\n\t\t\t[\n\t\t\t\t-1 -> { y },\n\t\t\t\t0 -> { y - 1 }\n\t\t\t]\n\t\t);\n\t\t1.to(n - 1).allSatisfy { :i |\n\t\t\t1.to(i).sum { :j |\n\t\t\t\ty[j]\n\t\t\t}.isNonNegative\n\t\t} & { w.sum.isZero }\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isLukasiewiczWord",
  ["y"],
  sl.annotateFunction(function (_y) {
    /* Statements */
    return _isLukasiewiczWord_2(_y, 0n);
  }, ["y"]),
  "{ :y |\n\t\tisLukasiewiczWord(y, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isMotzkinWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _equalsSign_2(_sort_1(_nub_1(_self)), [0n, 1n, 2n]),
      sl.annotateFunction(function () {
        /* Statements */
        return _isLukasiewiczWord_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.nub.sort = [0 1 2] & {\n\t\t\tself.isLukasiewiczWord\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isRestrictedGrowthString",
  ["a", "one"],
  sl.annotateFunction(function (_a, _one) {
    /* Statements */
    let _n = _size_1(_a);
    return _ampersand_2(
      _equalsSign_2(_at_2(_a, 1n), _one),
      sl.annotateFunction(function () {
        /* Statements */
        return _allSatisfy_2(
          _to_2(1n, _hyphenMinus_2(_n, 1n)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            return _lessThanSignEqualsSign_2(
              _at_2(_a, _plusSign_2(_i, 1n)),
              _plusSign_2(1n, _max_1(_ListView_4(_a, 1n, _i, 1n))),
            );
          }, ["i"]),
        );
      }, []),
    );
  }, ["a", "one"]),
  "{ :a :one |\n\t\tlet n = a.size;\n\t\ta[1] = one & {\n\t\t\t1.to(n - 1).allSatisfy { :i |\n\t\t\t\ta[i + 1] <= (1 + ListView(a, 1, i, 1).max)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isRestrictedGrowthString",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    return _isRestrictedGrowthString_2(_a, 1n);
  }, ["a"]),
  "{ :a |\n\t\ta.isRestrictedGrowthString(1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isTableau",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ampersand_2(
      _isSortedBy_2(_collect_2(_self, _size_1), _isGreaterOrEqual_2),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _isPermutationList_1(_catenate_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _allSatisfy_2(_self, _isSorted_1),
              sl.annotateFunction(function () {
                /* Statements */
                return _allSatisfy_2(_transposeTableau_1(_self), _isSorted_1);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.collect(size/1).isSortedBy(isGreaterOrEqual/2) & {\n\t\t\tself.catenate.isPermutationList & {\n\t\t\t\tself.allSatisfy(isSorted/1) & {\n\t\t\t\t\tself.transposeTableau.allSatisfy(isSorted/1)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "setPartition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      _size_1(_self),
    );
    _withIndexDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _addInPlace_2(_at_2(_answer, _each), _index);
      }, ["each", "index"]),
    );
    return _canonicalSetPartition_1(_reject_2(_answer, _isEmpty_1));
  }, ["self"]),
  "{ :self |\n\t\tlet answer = { [] } ! self.size;\n\t\tself.withIndexDo { :each :index |\n\t\t\tanswer.at(each).add!(index)\n\t\t};\n\t\tanswer.reject(isEmpty/1).canonicalSetPartition\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "transposeTableau",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _max_1(_collect_2(_self, _size_1));
    return _toAsCollect_4(
      1n,
      _n,
      _first_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        return _deleteMissing_1(
          _collect_2(
            _self,
            sl.annotateFunction(function (_row) {
              /* Statements */
              return _atOrNil_2(_row, _index);
            }, ["row"]),
          ),
        );
      }, ["index"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.collect(size/1).max;\n\t\t1.toAsCollect(n, self.first) { :index |\n\t\t\tself.collect { :row |\n\t\t\t\trow.atOrNil(index)\n\t\t\t}.deleteMissing\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Combinatorics",
  "combinations",
  ["self", "m"],
  sl.annotateFunction(function (_self, _m) {
    /* Statements */
    let _answer = [];
    _combinationsAtATimeDo_3(
      _self,
      _m,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _copy_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self", "m"]),
  "{ :self :m |\n\t\tlet answer = [];\n\t\tself.combinationsAtATimeDo(m) { :each |\n\t\t\tanswer.add!(each.copy)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Combinatorics",
  "combinationsAtATimeDo",
  ["self", "kk", "aBlock/1"],
  sl.annotateFunction(function (_self, _kk, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _kk, _aBlock_1",
    ); /* Statements */
    let _aCollection = _List_2(_kk, null);
    return _combinationsAtInAfterDo_5(_self, 1n, _aCollection, 0n, _aBlock_1);
  }, ["self", "kk", "aBlock/1"]),
  "{ :self :kk :aBlock/1 |\n\t\tlet aCollection = List(kk, nil);\n\t\tself.combinationsAtInAfterDo(1, aCollection, 0, aBlock/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Combinatorics",
  "combinationsAtInAfterDo",
  ["self", "j", "aCollection", "n", "aBlock/1"],
  sl.annotateFunction(function (_self, _j, _aCollection, _n, _aBlock_1) {
    sl.splArityCheck(
      _aBlock_1,
      1,
      "Block definition: _self, _j, _aCollection, _n, _aBlock_1",
    ); /* Statements */
    return _toDo_3(
      _plusSign_2(_n, 1n),
      _size_1(_self),
      sl.annotateFunction(function (_index) {
        /* Statements */
        _putInPlace_3(_aCollection, _j, _at_2(_self, _index));
        return _if_3(
          _equalsSign_2(_j, _size_1(_aCollection)),
          sl.annotateFunction(function () {
            /* Statements */
            return _aBlock_1(_aCollection);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _combinationsAtInAfterDo_5(
              _self,
              _plusSign_2(_j, 1n),
              _aCollection,
              _index,
              _aBlock_1,
            );
          }, []),
        );
      }, ["index"]),
    );
  }, ["self", "j", "aCollection", "n", "aBlock/1"]),
  "{ :self :j :aCollection :n :aBlock/1 |\n\t\t(n + 1).toDo(self.size) { :index |\n\t\t\taCollection[j] := self[index];\n\t\t\t(j = aCollection.size).if {\n\t\t\t\taBlock(aCollection)\n\t\t\t} {\n\t\t\t\tself.combinationsAtInAfterDo(j + 1, aCollection, index, aBlock/1)\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Combinatorics",
  "deBruijnSequence",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _catenate_1(
      _select_2(
        _lyndonWords_2(_self, _anInteger),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _divisible_2(_anInteger, _size_1(_each));
        }, ["each"]),
      ),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.lyndonWords(anInteger).select { :each |\n\t\t\tanInteger.divisible(each.size)\n\t\t}.catenate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Sequence",
  "Combinatorics",
  "isDeBruijnSequence",
  ["x", "k", "n"],
  sl.annotateFunction(function (_x, _k, _n) {
    /* Statements */
    let _a = _sort_1(_nub_1(_x));
    return _ampersand_2(
      _equalsSign_2(_size_1(_a), _k),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_x), _circumflexAccent_2(_k, _n)),
          sl.annotateFunction(function () {
            /* Statements */
            let _b = _tuples_2(_a, _n);
            let _c = _plusSignPlusSign_2(
              _x,
              _first_2(_x, _hyphenMinus_2(_n, 1n)),
            );
            return _allSatisfy_2(
              _b,
              sl.annotateFunction(function (_d) {
                /* Statements */
                return _includesSubstring_2(_c, _d);
              }, ["d"]),
            );
          }, []),
        );
      }, []),
    );
  }, ["x", "k", "n"]),
  "{ :x :k :n |\n\t\tlet a = x.nub.sort;\n\t\t(a.size = k) & {\n\t\t\tx.size = (k ^ n) & {\n\t\t\t\tlet b = a.tuples(n);\n\t\t\t\tlet c = x ++ x.first(n - 1);\n\t\t\t\tb.allSatisfy { :d |\n\t\t\t\t\tc.includesSubstring(d)\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "Combinatorics",
  "deBruijnSequenceCount",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _circumflexAccent_2(
        _factorial_1(_k),
        _circumflexAccent_2(_k, _hyphenMinus_2(_n, 1n)),
      ),
      _circumflexAccent_2(_k, _n),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\t(k.factorial ^ (k ^ (n - 1L))) // (k ^ n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "Combinatorics",
  "deBruijnSequenceCount",
  ["k", "n"],
  sl.annotateFunction(function (_k, _n) {
    /* Statements */
    return _solidusSolidus_2(
      _circumflexAccent_2(
        _factorial_1(_k),
        _circumflexAccent_2(_k, _hyphenMinus_2(_n, 1n)),
      ),
      _circumflexAccent_2(_k, _n),
    );
  }, ["k", "n"]),
  "{ :k :n |\n\t\t(k.factorial ^ (k ^ (n - 1L))) // (k ^ n)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "bockerLiptakAlgorithm",
  ["a"],
  sl.annotateFunction(function (_a) {
    /* Statements */
    let _k = _size_1(_a);
    let _n = _List_2(_at_2(_a, 1n), Infinity);
    let _t = [];
    _putInPlace_3(_n, 1n, 0n);
    _addInPlace_2(_t, _copy_1(_n));
    _toDo_3(
      2n,
      _k,
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _d = _gcd_2(_at_2(_a, 1n), _at_2(_a, _i));
        _toDo_3(
          1n,
          _d,
          sl.annotateFunction(function (_r) {
            /* Statements */
            let _q = _listThenTo_3(
              _r,
              _plusSign_2(_r, _d),
              _plusSign_2(_r, _hyphenMinus_2(_at_2(_a, 1n), _d)),
            );
            let _m = _min_1(_atAll_2(_n, _q));
            return _ifTrue_2(
              _lessThanSign_2(_m, Infinity),
              sl.annotateFunction(function () {
                /* Statements */
                return _timesRepeat_2(
                  _solidusSolidus_2(_at_2(_a, 1n), _d),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _m = _plusSign_2(_m, _at_2(_a, _i));
                    let _p = _percentSign_2(_m, _at_2(_a, 1n));
                    _m = _min_2(_m, _at_2(_n, _plusSign_2(_p, 1n)));
                    return _putInPlace_3(_n, _plusSign_2(_p, 1n), _m);
                  }, []),
                );
              }, []),
            );
          }, ["r"]),
        );
        return _addInPlace_2(_t, _copy_1(_n));
      }, ["i"]),
    );
    return _t;
  }, ["a"]),
  "{ :a |\n\t\tlet k = a.size;\n\t\tlet n = List(a[1], Infinity);\n\t\tlet t = [];\n\t\tn[1] := 0;\n\t\tt.add!(n.copy);\n\t\t2.toDo(k) { :i |\n\t\t\tlet d = gcd(a[1], a[i]);\n\t\t\t1.toDo(d) { :r |\n\t\t\t\tlet q = [r, r + d .. r + (a[1] - d)];\n\t\t\t\tlet m = min(n.atAll(q));\n\t\t\t\t(m < Infinity).ifTrue {\n\t\t\t\t\t(a[1] // d).timesRepeat {\n\t\t\t\t\t\tm := m + a[i];\n\t\t\t\t\t\tlet p = m % a[1];\n\t\t\t\t\t\tm := min(m, n[p + 1]);\n\t\t\t\t\t\tn[p + 1] := m\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t};\n\t\t\tt.add!(n.copy)\n\t\t};\n\t\tt\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "frobeniusNumber",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _includes_2(_self, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return -1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _exclamationMarkEqualsSign_2(_gcd_1(_self), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return Infinity;
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _r = _last_1(_bockerLiptakAlgorithm_1(_sort_1(_self)));
            return _hyphenMinus_2(_max_1(_r), _min_1(_self));
          }, []),
        );
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.includes(1).if {\n\t\t\t-1\n\t\t} {\n\t\t\t(self.gcd != 1).if {\n\t\t\t\tInfinity\n\t\t\t} {\n\t\t\t\tlet r = self.sort.bockerLiptakAlgorithm.last;\n\t\t\t\tr.max - self.min\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "frobeniusSolve",
  ["a", "b"],
  sl.annotateFunction(function (_a, _b) {
    /* Statements */
    let _ert = _bockerLiptakAlgorithm_1(_a);
    let _c = _List_2(_size_1(_a), 0n);
    let _answer = [];
    let _f_2 = sl.annotateFunction(function (_m, _i) {
      /* Statements */
      return _if_3(
        _equalsSign_2(_i, 1n),
        sl.annotateFunction(function () {
          /* Statements */
          _putInPlace_3(_c, 1n, _solidusSolidus_2(_m, _at_2(_a, 1n)));
          return _addInPlace_2(_answer, _copy_1(_c));
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          let _lc = _lcm_2(_at_2(_a, 1n), _at_2(_a, _i));
          let _l = _solidusSolidus_2(_lc, _at_2(_a, _i));
          return _toDo_3(
            0n,
            _hyphenMinus_2(_l, 1n),
            sl.annotateFunction(function (_j) {
              /* Statements */
              let _mm = _hyphenMinus_2(_m, _asterisk_2(_j, _at_2(_a, _i)));
              let _r = _percentSign_2(_mm, _at_2(_a, 1n));
              let _lb = _at_2(
                _at_2(_ert, _hyphenMinus_2(_i, 1n)),
                _plusSign_2(_r, 1n),
              );
              _putInPlace_3(_c, _i, _j);
              return _ifTrue_2(
                _exclamationMarkEqualsSign_2(_lb, Infinity),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _whileTrue_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _greaterThanSignEqualsSign_2(_mm, _lb);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _f_2(_mm, _hyphenMinus_2(_i, 1n));
                      _mm = _hyphenMinus_2(_mm, _lc);
                      return _putInPlace_3(
                        _c,
                        _i,
                        _plusSign_2(_at_2(_c, _i), _l),
                      );
                    }, []),
                  );
                }, []),
              );
            }, ["j"]),
          );
        }, []),
      );
    }, ["m", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    _f_2(_b, _size_1(_a));
    return _sortByInPlace_2(_answer, _precedes_2);
  }, ["a", "b"]),
  "{ :a :b |\n\t\tlet ert = a.bockerLiptakAlgorithm;\n\t\tlet c = List(a.size, 0);\n\t\tlet answer = [];\n\t\tlet f = { :m :i |\n\t\t\t(i = 1).if {\n\t\t\t\tc[1] := m // a[1];\n\t\t\t\tanswer.add!(c.copy)\n\t\t\t} {\n\t\t\t\tlet lc = lcm(a[1], a[i]);\n\t\t\t\tlet l = lc // a[i];\n\t\t\t\t0.toDo(l - 1) { :j |\n\t\t\t\t\tlet mm = m - (j * a[i]);\n\t\t\t\t\tlet r = mm % a[1];\n\t\t\t\t\tlet lb = ert[i - 1][r + 1];\n\t\t\t\t\tc[i] := j;\n\t\t\t\t\t(lb != Infinity).ifTrue {\n\t\t\t\t\t\t{\n\t\t\t\t\t\t\tmm >= lb\n\t\t\t\t\t\t}.whileTrue {\n\t\t\t\t\t\t\tf(mm, i - 1);\n\t\t\t\t\t\t\tmm := mm - lc;\n\t\t\t\t\t\t\tc[i] := c[i] + l\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf(b, a.size);\n\t\tanswer.sortBy!(precedes/2)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isLatticeWord",
  ["self", "alphabet"],
  sl.annotateFunction(function (_self, _alphabet) {
    /* Statements */
    let _letters = _allButLast_1(_alphabet);
    return _allSatisfy_2(
      _prefixes_1(_self),
      sl.annotateFunction(function (_word) {
        /* Statements */
        let _a = _Multiset_2(_word, _equalsSignEqualsSign_2);
        return _allSatisfy_2(
          _letters,
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _b = _occurrencesOf_2(_a, _i);
            let _c = _occurrencesOf_2(_a, _plusSign_2(_i, 1n));
            return _greaterThanSignEqualsSign_2(_b, _c);
          }, ["i"]),
        );
      }, ["word"]),
    );
  }, ["self", "alphabet"]),
  "{ :self :alphabet |\n\t\tlet letters = alphabet.allButLast;\n\t\tself.prefixes.allSatisfy { :word |\n\t\t\tlet a = Multiset(word, ==);\n\t\t\tletters.allSatisfy { :i |\n\t\t\t\tlet b = a.occurrencesOf(i);\n\t\t\t\tlet c = a.occurrencesOf(i + 1);\n\t\t\t\tb >= c\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isLatticeWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _alphabet = _sort_1(_nub_1(_self));
    return _isLatticeWord_2(_self, _alphabet);
  }, ["self"]),
  "{ :self |\n\t\tlet alphabet = self.nub.sort;\n\t\tself.isLatticeWord(alphabet)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "isYamanouchiWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isLatticeWord_1(_reverse_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.reverse.isLatticeWord\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Combinatorics",
  "deBruijnSequence",
  ["self", "anInteger"],
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _stringCatenate_1(
      _deBruijnSequence_2(_characters_1(_self), _anInteger),
    );
  }, ["self", "anInteger"]),
  "{ :self :anInteger |\n\t\tself.characters.deBruijnSequence(anInteger).stringCatenate\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Combinatorics",
  "lowerChristoffelWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar2, 1n);
    let _d = _at_2(__SplVar2, 2n);
    return _lowerChristoffelWord_2(_self, _plusSign_2(_n, _d));
  }, ["self"]),
  "{ :self |\n\t\tlet [n, d] = self.numeratorDenominator;\n\t\tself.lowerChristoffelWord(n + d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Fraction",
  "Combinatorics",
  "upperChristoffelWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_numeratorDenominator_1(_self), 2n);
    let _n = _at_2(__SplVar3, 1n);
    let _d = _at_2(__SplVar3, 2n);
    return _lowerChristoffelWord_2(_self, _plusSign_2(_n, _d));
  }, ["self"]),
  "{ :self |\n\t\tlet [n, d] = self.numeratorDenominator;\n\t\tself.lowerChristoffelWord(n + d)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "Combinatorics",
  "duvalsAlgorithm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _size_1(_self);
    let _factorisation = [];
    let _i = 1n;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_i, _n);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _j = _plusSign_2(_i, 1n);
        let _k = _i;
        _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _ampersand_2(
              _lessThanSignEqualsSign_2(_j, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _precedesOrEqual_2(_at_2(_self, _k), _at_2(_self, _j));
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _if_3(
              _precedes_2(_at_2(_self, _k), _at_2(_self, _j)),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _i;
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                return _k = _plusSign_2(_k, 1n);
              }, []),
            );
            return _j = _plusSign_2(_j, 1n);
          }, []),
        );
        return _whileTrue_2(
          sl.annotateFunction(function () {
            /* Statements */
            return _lessThanSignEqualsSign_2(_i, _k);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(
              _factorisation,
              _copyFromTo_3(
                _self,
                _i,
                _hyphenMinus_2(_hyphenMinus_2(_plusSign_2(_i, _j), _k), 1n),
              ),
            );
            return _i = _hyphenMinus_2(_plusSign_2(_i, _j), _k);
          }, []),
        );
      }, []),
    );
    return _factorisation;
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.size;\n\t\tlet factorisation = [];\n\t\tlet i = 1;\n\t\t{ i <= n }.whileTrue {\n\t\t\tlet j = i + 1;\n\t\t\tlet k = i;\n\t\t\t{ j <= n & { self[k].precedesOrEqual(self[j]) } }.whileTrue {\n\t\t\t\tself[k].precedes(self[j]).if {\n\t\t\t\t\tk := i\n\t\t\t\t} {\n\t\t\t\t\tk := k + 1\n\t\t\t\t};\n\t\t\t\tj := j + 1\n\t\t\t};\n\t\t\t{ i <= k }.whileTrue {\n\t\t\t\tfactorisation.add!(\n\t\t\t\t\tself.copyFromTo(i, i + j - k - 1)\n\t\t\t\t);\n\t\t\t\ti := i + j - k\n\t\t\t}\n\t\t};\n\t\tfactorisation\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "String",
  "Combinatorics",
  "duvalsAlgorithm",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_duvalsAlgorithm_1(_characters_1(_self)), _stringJoin_1);
  }, ["self"]),
  "{ :self |\n\t\tself.characters.duvalsAlgorithm.collect(stringJoin/1)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "@Collection",
  "Combinatorics",
  "stirlingS2",
  ["n", "m"],
  sl.annotateFunction(function (_n, _m) {
    /* Statements */
    return _collect_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _stirlingS2_2(_each, _m);
      }, ["each"]),
    );
  }, ["n", "m"]),
  "{ :n :m |\n\t\tn.collect { :each |\n\t\t\tstirlingS2(each, m)\n\t\t}\n\t}",
);
