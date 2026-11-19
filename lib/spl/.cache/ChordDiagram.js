sl.addType(
  false,
  "ChordDiagram",
  "ChordDiagram",
  ["@Object", "@Store"],
  ["lengthVector"],
);

sl.copyTraitMethodsToType(
  "@Object",
  "ChordDiagram",
);

sl.copyTraitMethodsToType(
  "@Store",
  "ChordDiagram",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "Graph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tGraph(\n\t\t\tself.vertexList,\n\t\t\tself.edgeList\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "chordDiagramToGraph",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tGraph(\n\t\t\tself.vertexList,\n\t\t\tself.edgeList\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "chordDiagramPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _circularGraphPlot_2(
      _Graph_1(_self),
      _Record_1([["drawCircle", true]]),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.Graph.circularGraphPlot(\n\t\t\t(\n\t\t\t\tdrawCircle: true\n\t\t\t)\n\t\t)\n\t}",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "edgeList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _m = _asterisk_2(_size_1(_self), 2n);
    let _l = _lengthVector_1(_self);
    return _sortInPlace_1(
      _nub_2(
        _collect_2(
          _to_2(0n, _hyphenMinus_2(_m, 1n)),
          sl.annotateFunction(function (_i) {
            /* Statements */
            let _j = _percentSign_2(
              _plusSign_2(_i, _at_2(_l, _plusSign_2(_i, 1n))),
              _m,
            );
            return _plusSign_2(_sort_1([_i, _j]), 1n);
          }, ["i"]),
        ),
        _equalsSign_2,
      ),
    );
  }, ["self"]),
  "{ :self |\n\t\tlet m = self.size * 2L;\n\t\tlet l = self.lengthVector;\n\t\t0L.to(m - 1L).collect { :i |\n\t\t\tlet j = (i + l[i + 1L]) % m;\n\t\t\t[i, j].sort + 1L\n\t\t}.nub(=).sort!\n\t}",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "size",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _solidusSolidus_2(_size_1(_lengthVector_1(_self)), 2n);
  }, ["self"]),
  "{ :self |\n\t\tself.lengthVector.size // 2L\n\t}",
);

sl.addMethodToExistingType(
  "ChordDiagram",
  "ChordDiagram",
  "vertexList",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _asterisk_2(_size_1(_self), 2n));
  }, ["self"]),
  "{ :self |\n\t\t[1L .. self.size * 2L]\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ChordDiagram",
  "ChordDiagram",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isVector_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _lengthVectorToChordDiagram_1(_self);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _edgeListToChordDiagram_1(_self);
      }, []),
    );
  }, ["self"]),
  "{ :self |\n\t\tself.isVector.if {\n\t\t\tself.lengthVectorToChordDiagram\n\t\t} {\n\t\t\tself.edgeListToChordDiagram\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ChordDiagram",
  "chordDiagramPlot",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chordDiagramPlot_1(_ChordDiagram_1(_self));
  }, ["self"]),
  "{ :self |\n\t\tChordDiagram(self).chordDiagramPlot\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ChordDiagram",
  "edgeListToChordDiagram",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar1 = _assertIsOfSize_2(_shape_1(_self), 2n);
    let _m = _at_2(__SplVar1, 1n);
    let __SplUnused3 = _at_2(__SplVar1, 2n);
    let _v = _List_2(_asterisk_2(_m, 2n), 0n);
    _toDo_3(
      1n,
      _m,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_at_2(_self, _each), 2n);
        let _i = _at_2(__SplVar2, 1n);
        let _j = _at_2(__SplVar2, 2n);
        _putInPlace_3(_v, _i, _hyphenMinus_2(_j, _i));
        return _putInPlace_3(
          _v,
          _j,
          _hyphenMinus_2(_asterisk_2(_m, 2n), _hyphenMinus_2(_j, _i)),
        );
      }, ["each"]),
    );
    return _lengthVectorToChordDiagram_1(_v);
  }, ["self"]),
  "{ :self |\n\t\tlet [m, _] = self.shape;\n\t\tlet v = List(m * 2L, 0L);\n\t\t1L.toDo(m) { :each |\n\t\t\tlet [i, j] = self[each];\n\t\t\tv[i] := j - i;\n\t\t\tv[j] := (m * 2L) - (j - i)\n\t\t};\n\t\tlengthVectorToChordDiagram(v)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "List",
  "ChordDiagram",
  "lengthVectorToChordDiagram",
  ["self"],
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeSlots_2(_newChordDiagram_0(), _self);
  }, ["self"]),
  "{ :self |\n\t\tnewChordDiagram().initializeSlots(self)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ChordDiagram",
  "chordDiagramCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha_2 = sl.annotateFunction(function (_p, _q) {
          /* Statements */
          return _if_3(
            _isEven_1(_q),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(0n, _solidusSolidus_2(_p, 2n)),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _binomial_2(_p, _asterisk_2(2n, _k)),
                      _circumflexAccent_2(_q, _k),
                    ),
                    _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
                  );
                }, ["k"]),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _asterisk_2(
                _circumflexAccent_2(_q, _solidusSolidus_2(_p, 2n)),
                _doubleFactorial_1(_hyphenMinus_2(_p, 1n)),
              );
            }, []),
          );
        }, ["p", "q"]);
        sl.splArityCheck(_alpha_2, 2, "Initializer: _alpha_2");
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_asterisk_2(2n, _n)),
            sl.annotateFunction(function (_p) {
              /* Statements */
              let _q = _solidusSolidus_2(_asterisk_2(2n, _n), _p);
              return _asterisk_2(_alpha_2(_p, _q), _eulerPhi_1(_q));
            }, ["p"]),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet alpha = { :p :q |\n\t\t\t\tq.isEven.if {\n\t\t\t\t\t0L.to(p // 2).sum { :k |\n\t\t\t\t\t\tbinomial(p, 2L * k)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t(q ^ k)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t((2L * k) - 1L).doubleFactorial\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t(q ^ (p // 2L))\n\t\t\t\t\t*\n\t\t\t\t\t(p - 1L).doubleFactorial\n\t\t\t\t}\n\t\t\t};\n\t\t\t(2L * n).divisors.sum { :p |\n\t\t\t\tlet q = (2L * n) // p;\n\t\t\t\talpha(p, q) * eulerPhi(q)\n\t\t\t} // (2L * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ChordDiagram",
  "chordDiagramCount",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_n, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _alpha_2 = sl.annotateFunction(function (_p, _q) {
          /* Statements */
          return _if_3(
            _isEven_1(_q),
            sl.annotateFunction(function () {
              /* Statements */
              return _sum_2(
                _to_2(0n, _solidusSolidus_2(_p, 2n)),
                sl.annotateFunction(function (_k) {
                  /* Statements */
                  return _asterisk_2(
                    _asterisk_2(
                      _binomial_2(_p, _asterisk_2(2n, _k)),
                      _circumflexAccent_2(_q, _k),
                    ),
                    _doubleFactorial_1(_hyphenMinus_2(_asterisk_2(2n, _k), 1n)),
                  );
                }, ["k"]),
              );
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _asterisk_2(
                _circumflexAccent_2(_q, _solidusSolidus_2(_p, 2n)),
                _doubleFactorial_1(_hyphenMinus_2(_p, 1n)),
              );
            }, []),
          );
        }, ["p", "q"]);
        sl.splArityCheck(_alpha_2, 2, "Initializer: _alpha_2");
        return _solidusSolidus_2(
          _sum_2(
            _divisors_1(_asterisk_2(2n, _n)),
            sl.annotateFunction(function (_p) {
              /* Statements */
              let _q = _solidusSolidus_2(_asterisk_2(2n, _n), _p);
              return _asterisk_2(_alpha_2(_p, _q), _eulerPhi_1(_q));
            }, ["p"]),
          ),
          _asterisk_2(2n, _n),
        );
      }, []),
    );
  }, ["n"]),
  "{ :n |\n\t\t(n = 0L).if {\n\t\t\t1L\n\t\t} {\n\t\t\tlet alpha = { :p :q |\n\t\t\t\tq.isEven.if {\n\t\t\t\t\t0L.to(p // 2).sum { :k |\n\t\t\t\t\t\tbinomial(p, 2L * k)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t(q ^ k)\n\t\t\t\t\t\t*\n\t\t\t\t\t\t((2L * k) - 1L).doubleFactorial\n\t\t\t\t\t}\n\t\t\t\t} {\n\t\t\t\t\t(q ^ (p // 2L))\n\t\t\t\t\t*\n\t\t\t\t\t(p - 1L).doubleFactorial\n\t\t\t\t}\n\t\t\t};\n\t\t\t(2L * n).divisors.sum { :p |\n\t\t\t\tlet q = (2L * n) // p;\n\t\t\t\talpha(p, q) * eulerPhi(q)\n\t\t\t} // (2L * n)\n\t\t}\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ChordDiagram",
  "chordDiagrams",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _chordDiagramsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.chordDiagramsDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ChordDiagram",
  "chordDiagrams",
  ["n"],
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _answer = [];
    _chordDiagramsDo_2(
      _n,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["n"]),
  "{ :n |\n\t\tlet answer = [];\n\t\tn.chordDiagramsDo { :each |\n\t\t\tanswer.add!(each)\n\t\t};\n\t\tanswer\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Float",
  "ChordDiagram",
  "chordDiagramsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    let _m = _asterisk_2(2n, _n);
    let _l = _List_2(_plusSign_2(_m, 1n), 0n);
    let _a = _ListView_4(_l, 1n, _plusSign_2(_m, 1n), 0n);
    let _simpleChords_2 = sl.annotateFunction(function (_t, _p) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_t, _m),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_percentSign_2(_m, _p), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _f_1(_ChordDiagram_1(_allButFirst_1(_l)));
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _ampersand_2(
              _equalsSign_2(_at_2(_a, _t), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(
                  _plusSign_2(_t, _at_2(_a, _hyphenMinus_2(_t, _p))),
                  _m,
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              _toDo_3(
                _at_2(_a, _hyphenMinus_2(_t, _p)),
                _hyphenMinus_2(_m, _t),
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _ifTrue_2(
                    _equalsSign_2(_at_2(_a, _plusSign_2(_t, _j)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _putInPlace_3(_a, _t, _j);
                      _putInPlace_3(
                        _a,
                        _plusSign_2(_t, _j),
                        _hyphenMinus_2(_m, _j),
                      );
                      _if_3(
                        _equalsSign_2(
                          _at_2(_a, _t),
                          _at_2(_a, _hyphenMinus_2(_t, _p)),
                        ),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                        }, []),
                      );
                      return _putInPlace_3(_a, _plusSign_2(_t, _j), 0n);
                    }, []),
                  );
                }, ["j"]),
              );
              return _putInPlace_3(_a, _t, 0n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_at_2(_a, _t), _at_2(_a, _hyphenMinus_2(_t, _p))),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ifTrue_2(
                    _greaterThanSign_2(
                      _at_2(_a, _t),
                      _at_2(_a, _hyphenMinus_2(_t, _p)),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["t", "p"]);
    sl.splArityCheck(_simpleChords_2, 2, "Initializer: _simpleChords_2");
    _putInPlace_3(_a, 1n, 0n);
    return _simpleChords_2(1n, 1n);
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\tlet m = 2L * n;\n\t\tlet l = List(m + 1L, 0L);\n\t\tlet a = ListView(l, 1L, m + 1L, 0L);\n\t\tlet simpleChords = { :t :p |\n\t\t\t(t > m).if {\n\t\t\t\t(m % p = 0L).ifTrue {\n\t\t\t\t\tf(ChordDiagram(l.allButFirst))\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\ta[t] = 0L & {\n\t\t\t\t\t\t(t + a[t - p]) <= m\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\ta[t - p].toDo(m - t) { :j |\n\t\t\t\t\t\t(a[t + j] = 0L).ifTrue {\n\t\t\t\t\t\t\ta[t] := j;\n\t\t\t\t\t\t\ta[t + j] := m - j;\n\t\t\t\t\t\t\t(a[t] = a[t - p]).if {\n\t\t\t\t\t\t\t\tsimpleChords(t + 1L, p)\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\tsimpleChords(t + 1L, t)\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\ta[t + j] := 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\ta[t] := 0L\n\t\t\t\t} {\n\t\t\t\t\t(a[t] = a[t - p]).if {\n\t\t\t\t\t\tsimpleChords(t + 1L, p)\n\t\t\t\t\t} {\n\t\t\t\t\t\t(a[t] > a[t - p]).ifTrue {\n\t\t\t\t\t\t\tsimpleChords(t + 1L, t)\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[1L] := 0L;\n\t\tsimpleChords(1L, 1L)\n\t}",
);

sl.extendTypeOrTraitWithMethod(
  "Integer",
  "ChordDiagram",
  "chordDiagramsDo",
  ["n", "f/1"],
  sl.annotateFunction(function (_n, _f_1) {
    sl.splArityCheck(_f_1, 1, "Block definition: _n, _f_1"); /* Statements */
    let _m = _asterisk_2(2n, _n);
    let _l = _List_2(_plusSign_2(_m, 1n), 0n);
    let _a = _ListView_4(_l, 1n, _plusSign_2(_m, 1n), 0n);
    let _simpleChords_2 = sl.annotateFunction(function (_t, _p) {
      /* Statements */
      return _if_3(
        _greaterThanSign_2(_t, _m),
        sl.annotateFunction(function () {
          /* Statements */
          return _ifTrue_2(
            _equalsSign_2(_percentSign_2(_m, _p), 0n),
            sl.annotateFunction(function () {
              /* Statements */
              return _f_1(_ChordDiagram_1(_allButFirst_1(_l)));
            }, []),
          );
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _if_3(
            _ampersand_2(
              _equalsSign_2(_at_2(_a, _t), 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _lessThanSignEqualsSign_2(
                  _plusSign_2(_t, _at_2(_a, _hyphenMinus_2(_t, _p))),
                  _m,
                );
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              _toDo_3(
                _at_2(_a, _hyphenMinus_2(_t, _p)),
                _hyphenMinus_2(_m, _t),
                sl.annotateFunction(function (_j) {
                  /* Statements */
                  return _ifTrue_2(
                    _equalsSign_2(_at_2(_a, _plusSign_2(_t, _j)), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      _putInPlace_3(_a, _t, _j);
                      _putInPlace_3(
                        _a,
                        _plusSign_2(_t, _j),
                        _hyphenMinus_2(_m, _j),
                      );
                      _if_3(
                        _equalsSign_2(
                          _at_2(_a, _t),
                          _at_2(_a, _hyphenMinus_2(_t, _p)),
                        ),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                        }, []),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                        }, []),
                      );
                      return _putInPlace_3(_a, _plusSign_2(_t, _j), 0n);
                    }, []),
                  );
                }, ["j"]),
              );
              return _putInPlace_3(_a, _t, 0n);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _if_3(
                _equalsSign_2(_at_2(_a, _t), _at_2(_a, _hyphenMinus_2(_t, _p))),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _simpleChords_2(_plusSign_2(_t, 1n), _p);
                }, []),
                sl.annotateFunction(function () {
                  /* Statements */
                  return _ifTrue_2(
                    _greaterThanSign_2(
                      _at_2(_a, _t),
                      _at_2(_a, _hyphenMinus_2(_t, _p)),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _simpleChords_2(_plusSign_2(_t, 1n), _t);
                    }, []),
                  );
                }, []),
              );
            }, []),
          );
        }, []),
      );
    }, ["t", "p"]);
    sl.splArityCheck(_simpleChords_2, 2, "Initializer: _simpleChords_2");
    _putInPlace_3(_a, 1n, 0n);
    return _simpleChords_2(1n, 1n);
  }, ["n", "f/1"]),
  "{ :n :f/1 |\n\t\tlet m = 2L * n;\n\t\tlet l = List(m + 1L, 0L);\n\t\tlet a = ListView(l, 1L, m + 1L, 0L);\n\t\tlet simpleChords = { :t :p |\n\t\t\t(t > m).if {\n\t\t\t\t(m % p = 0L).ifTrue {\n\t\t\t\t\tf(ChordDiagram(l.allButFirst))\n\t\t\t\t}\n\t\t\t} {\n\t\t\t\t(\n\t\t\t\t\ta[t] = 0L & {\n\t\t\t\t\t\t(t + a[t - p]) <= m\n\t\t\t\t\t}\n\t\t\t\t).if {\n\t\t\t\t\ta[t - p].toDo(m - t) { :j |\n\t\t\t\t\t\t(a[t + j] = 0L).ifTrue {\n\t\t\t\t\t\t\ta[t] := j;\n\t\t\t\t\t\t\ta[t + j] := m - j;\n\t\t\t\t\t\t\t(a[t] = a[t - p]).if {\n\t\t\t\t\t\t\t\tsimpleChords(t + 1L, p)\n\t\t\t\t\t\t\t} {\n\t\t\t\t\t\t\t\tsimpleChords(t + 1L, t)\n\t\t\t\t\t\t\t};\n\t\t\t\t\t\t\ta[t + j] := 0L\n\t\t\t\t\t\t}\n\t\t\t\t\t};\n\t\t\t\t\ta[t] := 0L\n\t\t\t\t} {\n\t\t\t\t\t(a[t] = a[t - p]).if {\n\t\t\t\t\t\tsimpleChords(t + 1L, p)\n\t\t\t\t\t} {\n\t\t\t\t\t\t(a[t] > a[t - p]).ifTrue {\n\t\t\t\t\t\t\tsimpleChords(t + 1L, t)\n\t\t\t\t\t\t}\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t};\n\t\ta[1L] := 0L;\n\t\tsimpleChords(1L, 1L)\n\t}",
);
