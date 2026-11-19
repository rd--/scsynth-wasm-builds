sl.addType(
  false,
  "DyckWord",
  "DyckWord",
  ["@Object", "@Store"],
  ["word", "tokens"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "DyckWord",
);

sl.copyTraitMethodsToType(
  "@Store",
  "DyckWord",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "binaryExpansion",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_tokens_1(_self), 2n);
    let _a = _at_2(__SplVar1, 1n);
    let _b = _at_2(__SplVar1, 2n);
    return _collect_2(
      _word_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _boole_1(_equalsSign_2(_each, _a));
      }, ["each"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.tokens;\n\t\tself.word.collect { :each |\n\t\t\t(each = a).boole\n\t\t}\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "chordDiagram",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ChordDiagram_1(_edgeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tChordDiagram(self.edgeList)\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "chordDiagramPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chordDiagramPlot_1(_edgeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.edgeList.chordDiagramPlot\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "edgeList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar2 = _assertIsOfSize_2(_tokens_1(_self), 2n);
    let _a = _at_2(__SplVar2, 1n);
    let _b = _at_2(__SplVar2, 2n);
    let _w = _word_1(_self);
    let _n = _size_1(_w);
    let _e = [];
    let _h = _heightList_1(_self);
    _toDo_3(
      1n,
      _n,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_w, _i), _a),
          sl.annotateFunction(function () {
            /* Statements */
            let _j = _hyphenMinus_2(
              _indexOfStartingAtBy_4(
                _h,
                _at_2(_h, _i),
                _plusSign_2(_i, 1n),
                _isEqual_2,
              ),
              1n,
            );
            return _addInPlace_2(_e, [_i, _j]);
          }, []),
        );
      }, ["i"]),
    );
    return _e;
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.tokens;\n\t\tlet w = self.word;\n\t\tlet n = w.size;\n\t\tlet e = [];\n\t\tlet h = self.heightList;\n\t\t1.toDo(n) { :i |\n\t\t\t(w[i] = a).ifTrue {\n\t\t\t\tlet j = h.indexOfStartingAtBy(h[i], i + 1, isEqual/2) - 1;\n\t\t\t\te.add!([i, j])\n\t\t\t}\n\t\t};\n\t\te\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "graph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tGraph(self.vertexList, self.edgeList)\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "graphPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graphPlot_1(_graph_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.graph.graphPlot\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "heightList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar3 = _assertIsOfSize_2(_tokens_1(_self), 2n);
    let _a = _at_2(__SplVar3, 1n);
    let _b = _at_2(__SplVar3, 2n);
    let _h = 0n;
    let _answer = [_h];
    _do_2(
      _word_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _h = _if_3(
          _equalsSign_2(_each, _a),
          sl.annotateFunction(function () {
            /* Statements */
            return _plusSign_2(_h, 1n);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _hyphenMinus_2(_h, 1n);
          }, []),
        );
        return _addInPlace_2(_answer, _h);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
  "{ :self |\n\t\tlet [a, b] = self.tokens;\n\t\tlet h = 0;\n\t\tlet answer = [h];\n\t\tself.word.do { :each |\n\t\t\th := (each = a).if { h + 1 } { h - 1 };\n\t\t\tanswer.add!(h)\n\t\t};\n\t\tanswer\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "integer",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fromDigits_2(_binaryExpansion_1(_self), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.binaryExpansion.fromDigits(2)\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "length",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_word_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.word.size\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "linearGraphPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearGraphPlot_1(_graph_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.graph.linearGraphPlot\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "lukasiewiczWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _w = [];
    _do_2(
      _tree_1(_self),
      sl.annotateFunction(function (_t) {
        /* Statements */
        return _addInPlace_2(_w, _size_1(_t));
      }, ["t"]),
    );
    return _allButLast_1(_w);
  }, ["self"]),
  "{ :self |\n\t\tlet w = [];\n\t\tself.tree.do { :t |\n\t\t\tw.add!(t.size)\n\t\t};\n\t\tw.allButLast\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "noncrossingSetPartition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _length_1(_self);
    let _b = _binaryExpansion_1(_self);
    let _i = 1n;
    let _j = true;
    let _u = [];
    let _r = [[]];
    _do_2(
      _b,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_x, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_u, _i);
            _i = _plusSign_2(_i, 1n);
            return _ifFalse_2(
              _j,
              sl.annotateFunction(function () {
                /* Statements */
                _addInPlace_2(_r, []);
                return _j = true;
              }, []),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            _addInPlace_2(_last_1(_r), _removeLastInPlace_1(_u));
            return _j = false;
          }, []),
        );
      }, ["x"]),
    );
    return _r;
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.length;\n\t\tlet b = self.binaryExpansion;\n\t\tlet i = 1;\n\t\tlet j = true;\n\t\tlet u = [];\n\t\tlet r = [[]];\n\t\tb.do { :x |\n\t\t\t(x = 1).if {\n\t\t\t\tu.add!(i);\n\t\t\t\ti := i + 1;\n\t\t\t\tj.ifFalse {\n\t\t\t\t\tr.add!([]);\n\t\t\t\t\tj := true\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\tr.last.add!(u.removeLast!);\n\t\t\t\tj := false\n\t\t\t}\n\t\t};\n\t\tr\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "parenthesization",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _stringJoin_1(
      _collect_2(
        _binaryExpansion_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _equalsSign_2(_each, 1n),
            sl.annotateFunction(function () {
              /* Statements */
              return "(";
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return ")";
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.binaryExpansion.collect { :each |\n\t\t\t(each = 1).if { '(' } { ')' }\n\t\t}.stringJoin\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "parenthesizationList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _deepCollect_2(
      _List_1(_tree_1(_self)),
      sl.annotateFunction(function (_unused) {
        /* Statements */
        return [];
      }, ["unused"]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.tree.List.deepCollect { :unused | [] }\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "partitionPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _partitionPlot_1(_setPartition_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.setPartition.partitionPlot\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "restrictedGrowthString",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _n = _length_1(_self);
    let _h = _heightList_1(_self);
    let _b = _binaryExpansion_1(_self);
    let _s = [];
    _toDo_3(
      1n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _ifTrue_2(
          _equalsSign_2(_at_2(_b, _i), 1n),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_s, _plusSign_2(_at_2(_h, _i), 1n));
          }, []),
        );
      }, ["i"]),
    );
    return _s;
  }, ["self"]),
  "{ :self |\n\t\tlet n = self.length;\n\t\tlet h = self.heightList;\n\t\tlet b = self.binaryExpansion;\n\t\tlet s = [];\n\t\t1.toDo(n - 1) { :i |\n\t\t\t(b[i] = 1).ifTrue {\n\t\t\t\ts.add!(h[i] + 1)\n\t\t\t}\n\t\t};\n\t\ts\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "setPartition",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _setPartition_1(_restrictedGrowthString_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.restrictedGrowthString.setPartition\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "tree",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _w = _binaryExpansion_1(_self);
    let _s = [_Tree_2(null, [])];
    _do_2(
      _w,
      sl.annotateFunction(function (_x) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_x, 1n),
          sl.annotateFunction(function () {
            /* Statements */
            let _t = _Tree_2(null, []);
            _addLastInPlace_2(_subTrees_1(_at_2(_s, 1n)), _t);
            return _addFirstInPlace_2(_s, _t);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _removeFirstInPlace_1(_s);
          }, []),
        );
      }, ["x"]),
    );
    return _at_2(_s, 1n);
  }, ["self"]),
  "{ :self |\n\t\tlet w = self.binaryExpansion;\n\t\tlet s = [Tree(nil, [])];\n\t\tw.do { :x |\n\t\t\t(x = 1).if {\n\t\t\t\tlet t = Tree(nil, []);\n\t\t\t\ts[1].subTrees.addLast!(t);\n\t\t\t\ts.addFirst!(t)\n\t\t\t} {\n\t\t\t\ts.removeFirst!\n\t\t\t}\n\t\t};\n\t\ts[1]\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "treePlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _treePlot_1(_tree_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tself.tree.treePlot\n\t}",
);

sl.addMethodToExistingType(
  "DyckWord",
  "DyckWord",
  "vertexList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _size_1(_word_1(_self)));
  }, ["self"]),
  "{ :self |\n\t\t[1 .. self.word.size]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DyckWord",
  "DyckWord",
  ["word", "tokens"],
  sl.annotateFunction(function (_word, _tokens) {
    /* Statements */
    return _if_3(
      _isDyckWord_2(_word, _tokens),
      sl.annotateFunction(function () {
        /* Statements */
        return _initializeSlots_3(_newDyckWord_0(), _word, _tokens);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_word, "DyckWord: invalid word");
      }, []),
    );
  }, ["word", "tokens"]),
  "{ :word :tokens |\n\t\tword.isDyckWord(tokens).if {\n\t\t\tnewDyckWord().initializeSlots(word, tokens)\n\t\t} {\n\t\t\tword.error('DyckWord: invalid word')\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DyckWord",
  "DyckWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _b = _at_2(__SplVar4, 1n);
    let _a = _at_2(__SplVar4, 2n);
    return _DyckWord_2(_self, [_a, _b]);
  }, ["self"]),
  "{ :self |\n\t\tlet [b, a] = self.minMax;\n\t\tDyckWord(self, [a, b])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DyckWord",
  "heightList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _heightList_1(_DyckWord_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tDyckWord(self).heightList\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DyckWord",
  "isDyckWord",
  ["self", "tokens"],
  sl.annotateFunction(function (_self, _tokens) {
    /* Statements */
    let _n = _size_1(_self);
    return _ampersand_2(
      _isEven_1(_n),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(
            _Set_2(_self, _equalsSignEqualsSign_2),
            _Set_2(_tokens, _equalsSignEqualsSign_2),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            let __SplVar5 = _assertIsOfSize_2(_tokens, 2n);
            let _a = _at_2(__SplVar5, 1n);
            let _b = _at_2(__SplVar5, 2n);
            let _k = 0n;
            let _h = 0n;
            _whileTrue_2(
              sl.annotateFunction(function () {
                /* Statements */
                return _ampersand_2(
                  _lessThanSign_2(_k, _n),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _greaterThanSignEqualsSign_2(_h, 0n);
                  }, []),
                );
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _k = _plusSign_2(_k, 1n);
                return _h = _if_3(
                  _equalsSign_2(_at_2(_self, _k), _a),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _plusSign_2(_h, 1n);
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _hyphenMinus_2(_h, 1n);
                  }, []),
                );
              }, []),
            );
            return _ampersand_2(
              _equalsSign_2(_k, _n),
              sl.annotateFunction(function () {
                /* Statements */
                return _equalsSign_2(_h, 0n);
              }, []),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "tokens"]),
  "{ :self :tokens |\n\t\tlet n = self.size;\n\t\tn.isEven & {\n\t\t\tSet(self, ==) = Set(tokens, ==) & {\n\t\t\t\tlet [a, b] = tokens;\n\t\t\t\tlet k = 0;\n\t\t\t\tlet h = 0;\n\t\t\t\t{ k < n & { h >= 0 } }.whileTrue {\n\t\t\t\t\tk := k + 1;\n\t\t\t\t\th := (self[k] = a).if { h + 1 } { h - 1 }\n\t\t\t\t};\n\t\t\t\tk = n & { h = 0 }\n\t\t\t}\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "DyckWord",
  "isDyckWord",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isDyckWord_2(_self, [1n, 0n]);
  }, ["self"]),
  "{ :self |\n\t\tself.isDyckWord([1 0])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DyckWord",
  "dyckWords",
  ["t", "letters"],
  sl.annotateFunction(function (_t, _letters) {
    /* Statements */
    let _r = [];
    _dyckWordsDo_3(
      _t,
      _letters,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _addInPlace_2(_r, _copy_1(_b));
      }, ["b"]),
    );
    return _r;
  }, ["t", "letters"]),
  "{ :t :letters |\n\t\tlet r = [];\n\t\tdyckWordsDo(t, letters) { :b |\n\t\t\tr.add!(b.copy)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DyckWord",
  "dyckWords",
  ["t", "letters"],
  sl.annotateFunction(function (_t, _letters) {
    /* Statements */
    let _r = [];
    _dyckWordsDo_3(
      _t,
      _letters,
      sl.annotateFunction(function (_b) {
        /* Statements */
        return _addInPlace_2(_r, _copy_1(_b));
      }, ["b"]),
    );
    return _r;
  }, ["t", "letters"]),
  "{ :t :letters |\n\t\tlet r = [];\n\t\tdyckWordsDo(t, letters) { :b |\n\t\t\tr.add!(b.copy)\n\t\t};\n\t\tr\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DyckWord",
  "dyckWords",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dyckWords_2(_self, [1n, 0n]);
  }, ["self"]),
  "{ :self |\n\t\tself.dyckWords([1 0])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DyckWord",
  "dyckWords",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dyckWords_2(_self, [1n, 0n]);
  }, ["self"]),
  "{ :self |\n\t\tself.dyckWords([1 0])\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DyckWord",
  "dyckWordsDo",
  ["t", "letters", "visit/1"],
  sl.annotateFunction(function (_t, _letters, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _t, _letters, _visit_1",
    ); /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_letters, 2n);
    let _one = _at_2(__SplVar6, 1n);
    let _zero = _at_2(__SplVar6, 2n);
    let _n = _asterisk_2(2n, _t);
    let _b = _plusSignPlusSign_2(_List_2(_t, _one), _List_2(_t, _zero));
    let _x = _t;
    let _y = _t;
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _hyphenMinus_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_b, _x, _zero);
        _putInPlace_3(_b, _y, _one);
        _x = _plusSign_2(_x, 1n);
        _y = _plusSign_2(_y, 1n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_b, _x), _zero),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSignEqualsSign_2(
                _x,
                _hyphenMinus_2(_asterisk_2(2n, _y), 2n),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _plusSign_2(_x, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, _x, _one);
                _putInPlace_3(_b, 2n, _zero);
                _x = 3n;
                return _y = 2n;
              }, []),
            );
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["t", "letters", "visit/1"]),
  "{ :t :letters :visit/1 |\n\t\tlet [one, zero] = letters;\n\t\tlet n = 2 * t;\n\t\tlet b = List(t, one) ++ List(t, zero);\n\t\tlet x = t;\n\t\tlet y = t;\n\t\tvisit(b);\n\t\t{ x < (n - 1) }.whileTrue {\n\t\t\tb[x] := zero;\n\t\t\tb[y] := one;\n\t\t\tx := x + 1;\n\t\t\ty := y + 1;\n\t\t\t(b[x] = zero).ifTrue {\n\t\t\t\t(x >= ((2 * y) - 2)).if {\n\t\t\t\t\tx := x + 1\n\t\t\t\t} {\n\t\t\t\t\tb[x] := one;\n\t\t\t\t\tb[2] := zero;\n\t\t\t\t\tx := 3;\n\t\t\t\t\ty := 2\n\t\t\t\t}\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DyckWord",
  "dyckWordsDo",
  ["t", "letters", "visit/1"],
  sl.annotateFunction(function (_t, _letters, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Block definition: _t, _letters, _visit_1",
    ); /* Statements */
    let __SplVar6 = _assertIsOfSize_2(_letters, 2n);
    let _one = _at_2(__SplVar6, 1n);
    let _zero = _at_2(__SplVar6, 2n);
    let _n = _asterisk_2(2n, _t);
    let _b = _plusSignPlusSign_2(_List_2(_t, _one), _List_2(_t, _zero));
    let _x = _t;
    let _y = _t;
    _visit_1(_b);
    return _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSign_2(_x, _hyphenMinus_2(_n, 1n));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _putInPlace_3(_b, _x, _zero);
        _putInPlace_3(_b, _y, _one);
        _x = _plusSign_2(_x, 1n);
        _y = _plusSign_2(_y, 1n);
        _ifTrue_2(
          _equalsSign_2(_at_2(_b, _x), _zero),
          sl.annotateFunction(function () {
            /* Statements */
            return _if_3(
              _greaterThanSignEqualsSign_2(
                _x,
                _hyphenMinus_2(_asterisk_2(2n, _y), 2n),
              ),
              sl.annotateFunction(function () {
                /* Statements */
                return _x = _plusSign_2(_x, 1n);
              }, []),
              sl.annotateFunction(function () {
                /* Statements */
                _putInPlace_3(_b, _x, _one);
                _putInPlace_3(_b, 2n, _zero);
                _x = 3n;
                return _y = 2n;
              }, []),
            );
          }, []),
        );
        return _visit_1(_b);
      }, []),
    );
  }, ["t", "letters", "visit/1"]),
  "{ :t :letters :visit/1 |\n\t\tlet [one, zero] = letters;\n\t\tlet n = 2 * t;\n\t\tlet b = List(t, one) ++ List(t, zero);\n\t\tlet x = t;\n\t\tlet y = t;\n\t\tvisit(b);\n\t\t{ x < (n - 1) }.whileTrue {\n\t\t\tb[x] := zero;\n\t\t\tb[y] := one;\n\t\t\tx := x + 1;\n\t\t\ty := y + 1;\n\t\t\t(b[x] = zero).ifTrue {\n\t\t\t\t(x >= ((2 * y) - 2)).if {\n\t\t\t\t\tx := x + 1\n\t\t\t\t} {\n\t\t\t\t\tb[x] := one;\n\t\t\t\t\tb[2] := zero;\n\t\t\t\t\tx := 3;\n\t\t\t\t\ty := 2\n\t\t\t\t}\n\t\t\t};\n\t\t\tvisit(b)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DyckWord",
  "dyckWordsRecursiveAlgorithm",
  ["n", "letters"],
  sl.annotateFunction(function (_n, _letters) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_letters, 2n);
    let _a = _at_2(__SplVar7, 1n);
    let _b = _at_2(__SplVar7, 2n);
    let _f_4 = sl.annotateFunction(function (_x, _i, _n0, _n1) {
      /* Statements */
      let _d0_0 = sl.annotateFunction(function () {
        /* Statements */
        return _f_4(
          _plusSignPlusSign_2(_x, [_a]),
          _plusSign_2(_i, 1n),
          _plusSign_2(_n0, 1n),
          _n1,
        );
      }, []);
      sl.splArityCheck(_d0_0, 0, "Initializer: _d0_0");
      let _d1_0 = sl.annotateFunction(function () {
        /* Statements */
        return _f_4(
          _plusSignPlusSign_2(_x, [_b]),
          _plusSign_2(_i, 1n),
          _n0,
          _plusSign_2(_n1, 1n),
        );
      }, []);
      sl.splArityCheck(_d1_0, 0, "Initializer: _d1_0");
      return _if_3(
        _ampersandAmpersand_2(
          _ampersandAmpersand_2(
            _lessThanSign_2(_n0, _n),
            _lessThanSign_2(_n1, _n),
          ),
          _greaterThanSign_2(_n0, _n1),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSignPlusSign_2(_d0_0(), _d1_0());
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _verticalLineVerticalLine_2(
              _ampersandAmpersand_2(
                _ampersandAmpersand_2(
                  _lessThanSign_2(_n0, _n),
                  _lessThanSign_2(_n1, _n),
                ),
                _equalsSign_2(_n0, _n1),
              ),
              _ampersandAmpersand_2(
                _lessThanSign_2(_n0, _n),
                _equalsSign_2(_n1, _n),
              ),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _d0_0();
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _ampersandAmpersand_2(
                  _equalsSign_2(_n0, _n),
                  _lessThanSign_2(_n1, _n),
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _d1_0();
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _ampersandAmpersand_2(
                      _equalsSign_2(_n0, _n1),
                      _equalsSign_2(_n1, _n),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return [_x];
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _error_2(_n, "Integer>>dyckWords");
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "i", "n0", "n1"]);
    sl.splArityCheck(_f_4, 4, "Initializer: _f_4");
    return _f_4([_a], 1n, 1n, 0n);
  }, ["n", "letters"]),
  "{ :n :letters |\n\t\tlet [a, b] = letters;\n\t\tlet f = { :x :i :n0 :n1 |\n\t\t\tlet d0 = { f(x ++ [a], i + 1, n0 + 1, n1) };\n\t\t\tlet d1 = { f(x ++ [b], i + 1, n0, n1 + 1) };\n\t\t\t((n0 < n) && (n1 < n) && (n0 > n1)).if {\n\t\t\t\td0() ++ d1()\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\t((n0 < n) && (n1 < n) && (n0 = n1)) ||\n\t\t\t\t\t((n0 < n) && (n1 = n))\n\t\t\t\t).if {\n\t\t\t\t\td0()\n\t\t\t\t} {\n\t\t\t\t\t((n0 = n) && (n1 < n)).if {\n\t\t\t\t\t\td1()\n\t\t\t\t\t} {\n\t\t\t\t\t\t((n0 = n1) && (n1 = n)).if {\n\t\t\t\t\t\t\t[x]\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tn.error('Integer>>dyckWords')\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf([a], 1, 1, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DyckWord",
  "dyckWordsRecursiveAlgorithm",
  ["n", "letters"],
  sl.annotateFunction(function (_n, _letters) {
    /* Statements */
    let __SplVar7 = _assertIsOfSize_2(_letters, 2n);
    let _a = _at_2(__SplVar7, 1n);
    let _b = _at_2(__SplVar7, 2n);
    let _f_4 = sl.annotateFunction(function (_x, _i, _n0, _n1) {
      /* Statements */
      let _d0_0 = sl.annotateFunction(function () {
        /* Statements */
        return _f_4(
          _plusSignPlusSign_2(_x, [_a]),
          _plusSign_2(_i, 1n),
          _plusSign_2(_n0, 1n),
          _n1,
        );
      }, []);
      sl.splArityCheck(_d0_0, 0, "Initializer: _d0_0");
      let _d1_0 = sl.annotateFunction(function () {
        /* Statements */
        return _f_4(
          _plusSignPlusSign_2(_x, [_b]),
          _plusSign_2(_i, 1n),
          _n0,
          _plusSign_2(_n1, 1n),
        );
      }, []);
      sl.splArityCheck(_d1_0, 0, "Initializer: _d1_0");
      return _if_3(
        _ampersandAmpersand_2(
          _ampersandAmpersand_2(
            _lessThanSign_2(_n0, _n),
            _lessThanSign_2(_n1, _n),
          ),
          _greaterThanSign_2(_n0, _n1),
        ),
        sl.annotateFunction(function () {
          /* Statements */
          return _plusSignPlusSign_2(_d0_0(), _d1_0());
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _verticalLineVerticalLine_2(
              _ampersandAmpersand_2(
                _ampersandAmpersand_2(
                  _lessThanSign_2(_n0, _n),
                  _lessThanSign_2(_n1, _n),
                ),
                _equalsSign_2(_n0, _n1),
              ),
              _ampersandAmpersand_2(
                _lessThanSign_2(_n0, _n),
                _equalsSign_2(_n1, _n),
              ),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              return _d0_0();
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _ampersandAmpersand_2(
                  _equalsSign_2(_n0, _n),
                  _lessThanSign_2(_n1, _n),
                ),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _d1_0();
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _if_3(
                    _ampersandAmpersand_2(
                      _equalsSign_2(_n0, _n1),
                      _equalsSign_2(_n1, _n),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return [_x];
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _error_2(_n, "Integer>>dyckWords");
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["x", "i", "n0", "n1"]);
    sl.splArityCheck(_f_4, 4, "Initializer: _f_4");
    return _f_4([_a], 1n, 1n, 0n);
  }, ["n", "letters"]),
  "{ :n :letters |\n\t\tlet [a, b] = letters;\n\t\tlet f = { :x :i :n0 :n1 |\n\t\t\tlet d0 = { f(x ++ [a], i + 1, n0 + 1, n1) };\n\t\t\tlet d1 = { f(x ++ [b], i + 1, n0, n1 + 1) };\n\t\t\t((n0 < n) && (n1 < n) && (n0 > n1)).if {\n\t\t\t\td0() ++ d1()\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\t((n0 < n) && (n1 < n) && (n0 = n1)) ||\n\t\t\t\t\t((n0 < n) && (n1 = n))\n\t\t\t\t).if {\n\t\t\t\t\td0()\n\t\t\t\t} {\n\t\t\t\t\t((n0 = n) && (n1 < n)).if {\n\t\t\t\t\t\td1()\n\t\t\t\t\t} {\n\t\t\t\t\t\t((n0 = n1) && (n1 = n)).if {\n\t\t\t\t\t\t\t[x]\n\t\t\t\t\t\t} {\n\t\t\t\t\t\t\tn.error('Integer>>dyckWords')\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\tf([a], 1, 1, 0)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "DyckWord",
  "isDyckWord",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _l = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _l = _plusSign_2(_l, _circumflexAccent_2(-1n, _n));
          _ifTrue_2(
            _lessThanSign_2(_l, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
          );
          return _n = _solidusSolidus_2(_n, 2n);
        }, []),
      );
      return _not_1(_greaterThanSign_2(_l, 0n));
    }, ["return/1"]));
  }, ["n"]),
  "{ :n |\n\t\twithReturn { :return/1 |\n\t\t\tlet l = 0;\n\t\t\t{ n > 0 }.whileTrue {\n\t\t\t\tl := l + (-1 ^ n);\n\t\t\t\t(l < 0).ifTrue {\n\t\t\t\t\tfalse.return\n\t\t\t\t};\n\t\t\t\tn := n // 2\n\t\t\t};\n\t\t\t(l > 0).not\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "DyckWord",
  "isDyckWord",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Block definition: _return_1",
      ); /* Statements */
      let _l = 0n;
      _whileTrue_2(
        sl.annotateFunction(function () {
          /* Statements */
          return _greaterThanSign_2(_n, 0n);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          _l = _plusSign_2(_l, _circumflexAccent_2(-1n, _n));
          _ifTrue_2(
            _lessThanSign_2(_l, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _return_1(false);
            }, []),
          );
          return _n = _solidusSolidus_2(_n, 2n);
        }, []),
      );
      return _not_1(_greaterThanSign_2(_l, 0n));
    }, ["return/1"]));
  }, ["n"]),
  "{ :n |\n\t\twithReturn { :return/1 |\n\t\t\tlet l = 0;\n\t\t\t{ n > 0 }.whileTrue {\n\t\t\t\tl := l + (-1 ^ n);\n\t\t\t\t(l < 0).ifTrue {\n\t\t\t\t\tfalse.return\n\t\t\t\t};\n\t\t\t\tn := n // 2\n\t\t\t};\n\t\t\t(l > 0).not\n\t\t}\n\t}",
);
