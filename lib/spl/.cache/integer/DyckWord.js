_declareType_6("DyckWord", false, "DyckWord", ["@Object", "@Store"], [
  "word",
  "tokens",
], "List");
_declareMethodList_3(["DyckWord"], "DyckWord", [[
  ["binaryExpansion"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYudG9rZW5zOwoJCXNlbGYud29yZC5jb2xsZWN0IHsgOmVhY2ggfAoJCQkoZWFjaCA9IGEpLmJvb2xlCgkJfQoJfQ==",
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
], [
  ["chordDiagram"],
  ["self"],
  "eyA6c2VsZiB8CgkJQ2hvcmREaWFncmFtKHNlbGYuZWRnZUxpc3QpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _ChordDiagram_1(_edgeList_1(_self));
  }, ["self"]),
], [
  ["chordDiagramPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGdlTGlzdC5jaG9yZERpYWdyYW1QbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _chordDiagramPlot_1(_edgeList_1(_self));
  }, ["self"]),
], [
  ["edgeList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYudG9rZW5zOwoJCWxldCB3ID0gc2VsZi53b3JkOwoJCWxldCBuID0gdy5zaXplOwoJCWxldCBlID0gW107CgkJbGV0IGggPSBzZWxmLmhlaWdodExpc3Q7CgkJMUwudG9EbyhuKSB7IDppIHwKCQkJKHdbaV0gPSBhKS5pZlRydWUgewoJCQkJbGV0IGogPSBoLmluZGV4T2ZTdGFydGluZ0F0QnkoaFtpXSwgaSArIDFMLCBpc0VxdWFsLzIpIC0gMUw7CgkJCQllLmFkZCEoW2ksIGpdKQoJCQl9CgkJfTsKCQllCgl9",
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
], [
  ["graph"],
  ["self"],
  "eyA6c2VsZiB8CgkJR3JhcGgoc2VsZi52ZXJ0ZXhMaXN0LCBzZWxmLmVkZ2VMaXN0KQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Graph_2(_vertexList_1(_self), _edgeList_1(_self));
  }, ["self"]),
], [
  ["graphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmFwaC5ncmFwaFBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graphPlot_1(_graph_1(_self));
  }, ["self"]),
], [
  ["heightList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFthLCBiXSA9IHNlbGYudG9rZW5zOwoJCWxldCBoID0gMEw7CgkJbGV0IGFuc3dlciA9IFtoXTsKCQlzZWxmLndvcmQuZG8geyA6ZWFjaCB8CgkJCWggOj0gKGVhY2ggPSBhKS5pZiB7IGggKyAxTCB9IHsgaCAtIDFMIH07CgkJCWFuc3dlci5hZGQhKGgpCgkJfTsKCQlhbnN3ZXIKCX0=",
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
], [
  ["integer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaW5hcnlFeHBhbnNpb24uZnJvbURpZ2l0cygyTCkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _fromDigits_2(_binaryExpansion_1(_self), 2n);
  }, ["self"]),
], [
  ["length"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53b3JkLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_word_1(_self));
  }, ["self"]),
], [
  ["linearGraphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5ncmFwaC5saW5lYXJHcmFwaFBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _linearGraphPlot_1(_graph_1(_self));
  }, ["self"]),
], [
  ["lukasiewiczWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHcgPSBbXTsKCQlzZWxmLnRyZWUuZG8geyA6dCB8CgkJCXcuYWRkISh0LnNpemUpCgkJfTsKCQl3LmFsbEJ1dExhc3QKCX0=",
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
], [
  ["noncrossingSetPartition"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmxlbmd0aDsKCQlsZXQgYiA9IHNlbGYuYmluYXJ5RXhwYW5zaW9uOwoJCWxldCBpID0gMUw7CgkJbGV0IGogPSB0cnVlOwoJCWxldCB1ID0gW107CgkJbGV0IHIgPSBbW11dOwoJCWIuZG8geyA6eCB8CgkJCSh4ID0gMUwpLmlmIHsKCQkJCXUuYWRkIShpKTsKCQkJCWkgOj0gaSArIDFMOwoJCQkJai5pZkZhbHNlIHsKCQkJCQlyLmFkZCEoW10pOwoJCQkJCWogOj0gdHJ1ZQoJCQkJfQoJCQl9IHsKCQkJCXIubGFzdC5hZGQhKHUucmVtb3ZlTGFzdCEpOwoJCQkJaiA6PSBmYWxzZQoJCQl9CgkJfTsKCQlyCgl9",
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
], [
  ["parenthesization"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iaW5hcnlFeHBhbnNpb24uY29sbGVjdCB7IDplYWNoIHwKCQkJKGVhY2ggPSAxTCkuaWYgeyAnKCcgfSB7ICcpJyB9CgkJfS5zdHJpbmdKb2luCgl9",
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
], [
  ["parenthesizationList"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmVlLkxpc3QuZGVlcENvbGxlY3QgeyA6dW51c2VkIHwgW10gfQoJfQ==",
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
], [
  ["partitionPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zZXRQYXJ0aXRpb24ucGFydGl0aW9uUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _partitionPlot_1(_setPartition_1(_self));
  }, ["self"]),
], [
  ["restrictedGrowthString"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG4gPSBzZWxmLmxlbmd0aDsKCQlsZXQgaCA9IHNlbGYuaGVpZ2h0TGlzdDsKCQlsZXQgYiA9IHNlbGYuYmluYXJ5RXhwYW5zaW9uOwoJCWxldCBzID0gW107CgkJMUwudG9EbyhuIC0gMUwpIHsgOmkgfAoJCQkoYltpXSA9IDFMKS5pZlRydWUgewoJCQkJcy5hZGQhKGhbaV0gKyAxTCkKCQkJfQoJCX07CgkJcwoJfQ==",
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
], [
  ["setPartition"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yZXN0cmljdGVkR3Jvd3RoU3RyaW5nLnNldFBhcnRpdGlvbgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _setPartition_1(_restrictedGrowthString_1(_self));
  }, ["self"]),
], [
  ["tree"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHcgPSBzZWxmLmJpbmFyeUV4cGFuc2lvbjsKCQlsZXQgcyA9IFtUcmVlKG5pbCwgW10pXTsKCQl3LmRvIHsgOnggfAoJCQkoeCA9IDFMKS5pZiB7CgkJCQlsZXQgdCA9IFRyZWUobmlsLCBbXSk7CgkJCQlzWzFMXS5zdWJUcmVlcy5hZGRMYXN0ISh0KTsKCQkJCXMuYWRkRmlyc3QhKHQpCgkJCX0gewoJCQkJcy5yZW1vdmVGaXJzdCEKCQkJfQoJCX07CgkJc1sxTF0KCX0=",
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
], [
  ["treePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmVlLnRyZWVQbG90Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _treePlot_1(_tree_1(_self));
  }, ["self"]),
], [
  ["vertexList"],
  ["self"],
  "eyA6c2VsZiB8CgkJWzFMIC4uIHNlbGYud29yZC5zaXplXQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _listRange_2(1n, _size_1(_word_1(_self)));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "DyckWord", [[
  ["DyckWord"],
  ["word", "tokens"],
  "eyA6d29yZCA6dG9rZW5zIHwKCQl3b3JkLmlzRHlja1dvcmQodG9rZW5zKS5pZiB7CgkJCXVuY2hlY2tlZER5Y2tXb3JkKHdvcmQsIHRva2VucykKCQl9IHsKCQkJd29yZC5lcnJvcignRHlja1dvcmQ6IGludmFsaWQgd29yZCcpCgkJfQoJfQ==",
  sl.annotateFunction(function (_word, _tokens) {
    /* Statements */
    return _if_3(
      _isDyckWord_2(_word, _tokens),
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedDyckWord_2(_word, _tokens);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_word, "DyckWord: invalid word");
      }, []),
    );
  }, ["word", "tokens"]),
], [
  ["DyckWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IFtiLCBhXSA9IHNlbGYubWluTWF4OwoJCUR5Y2tXb3JkKHNlbGYsIFthLCBiXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let __SplVar4 = _assertIsOfSize_2(_minMax_1(_self), 2n);
    let _b = _at_2(__SplVar4, 1n);
    let _a = _at_2(__SplVar4, 2n);
    return _DyckWord_2(_self, [_a, _b]);
  }, ["self"]),
], [
  ["heightList"],
  ["self"],
  "eyA6c2VsZiB8CgkJRHlja1dvcmQoc2VsZikuaGVpZ2h0TGlzdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _heightList_1(_DyckWord_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["List"], "DyckWord", [[
  ["isDyckWord"],
  ["self", "tokens"],
  "eyA6c2VsZiA6dG9rZW5zIHwKCQlsZXQgbiA9IHNlbGYuc2l6ZTsKCQluLmlzRXZlbiAmIHsKCQkJU2V0KHNlbGYsID09KSA9IFNldCh0b2tlbnMsID09KSAmIHsKCQkJCWxldCBbYSwgYl0gPSB0b2tlbnM7CgkJCQlsZXQgayA9IDBMOwoJCQkJbGV0IGggPSAwTDsKCQkJCXsKCQkJCQlrIDwgbiAmIHsKCQkJCQkJaCA+PSAwTAoJCQkJCX0KCQkJCX0ud2hpbGVUcnVlIHsKCQkJCQlrIDo9IGsgKyAxTDsKCQkJCQloIDo9IChzZWxmW2tdID0gYSkuaWYgeyBoICsgMUwgfSB7IGggLSAxTCB9CgkJCQl9OwoJCQkJayA9IG4gJiB7CgkJCQkJaCA9IDBMCgkJCQl9CgkJCX0KCQl9Cgl9",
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
], [
  ["isDyckWord"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0R5Y2tXb3JkKFsxTCAwTF0pCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isDyckWord_2(_self, [1n, 0n]);
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "DyckWord", [[
  ["dyckWords"],
  ["t", "letters"],
  "eyA6dCA6bGV0dGVycyB8CgkJbGV0IHIgPSBbXTsKCQlkeWNrV29yZHNEbyh0LCBsZXR0ZXJzKSB7IDpiIHwKCQkJci5hZGQhKGIuY29weSkKCQl9OwoJCXIKCX0=",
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
], [
  ["dyckWords"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5keWNrV29yZHMoWzFMIDBMXSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dyckWords_2(_self, [1n, 0n]);
  }, ["self"]),
], [
  ["dyckWordsDo"],
  ["t", "letters", "visit/1"],
  "eyA6dCA6bGV0dGVycyA6dmlzaXQvMSB8CgkJbGV0IFtvbmUsIHplcm9dID0gbGV0dGVyczsKCQlsZXQgbiA9IDJMICogdDsKCQlsZXQgYiA9IExpc3QodCwgb25lKSArKyBMaXN0KHQsIHplcm8pOwoJCWxldCB4ID0gdDsKCQlsZXQgeSA9IHQ7CgkJdmlzaXQoYik7CgkJewoJCQl4IDwgKG4gLSAxTCkKCQl9LndoaWxlVHJ1ZSB7CgkJCWJbeF0gOj0gemVybzsKCQkJYlt5XSA6PSBvbmU7CgkJCXggOj0geCArIDFMOwoJCQl5IDo9IHkgKyAxTDsKCQkJKGJbeF0gPSB6ZXJvKS5pZlRydWUgewoJCQkJKHggPj0gKCgyTCAqIHkpIC0gMkwpKS5pZiB7CgkJCQkJeCA6PSB4ICsgMUwKCQkJCX0gewoJCQkJCWJbeF0gOj0gb25lOwoJCQkJCWJbMl0gOj0gemVybzsKCQkJCQl4IDo9IDNMOwoJCQkJCXkgOj0gMkwKCQkJCX0KCQkJfTsKCQkJdmlzaXQoYikKCQl9Cgl9",
  sl.annotateFunction(function (_t, _letters, _visit_1) {
    sl.splArityCheck(
      _visit_1,
      1,
      "Function definition: _t, _letters, _visit_1",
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
], [
  ["dyckWordsRecursiveAlgorithm"],
  ["n", "letters"],
  "eyA6biA6bGV0dGVycyB8CgkJbGV0IFthLCBiXSA9IGxldHRlcnM7CgkJbGV0IGYgPSB7IDp4IDppIDpuMCA6bjEgfAoJCQlsZXQgZDAgPSB7IGYoeCArKyBbYV0sIGkgKyAxTCwgbjAgKyAxTCwgbjEpIH07CgkJCWxldCBkMSA9IHsgZih4ICsrIFtiXSwgaSArIDFMLCBuMCwgbjEgKyAxTCkgfTsKCQkJKChuMCA8IG4pICYmIChuMSA8IG4pICYmIChuMCA+IG4xKSkuaWYgewoJCQkJZDAoKSArKyBkMSgpCgkJCX0gewoJCQkJKAoJCQkJCSgobjAgPCBuKSAmJiAobjEgPCBuKSAmJiAobjAgPSBuMSkpIHx8CgkJCQkJKChuMCA8IG4pICYmIChuMSA9IG4pKQoJCQkJKS5pZiB7CgkJCQkJZDAoKQoJCQkJfSB7CgkJCQkJKChuMCA9IG4pICYmIChuMSA8IG4pKS5pZiB7CgkJCQkJCWQxKCkKCQkJCQl9IHsKCQkJCQkJKChuMCA9IG4xKSAmJiAobjEgPSBuKSkuaWYgewoJCQkJCQkJW3hdCgkJCQkJCX0gewoJCQkJCQkJbi5lcnJvcignSW50ZWdlcj4+ZHlja1dvcmRzJykKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX07CgkJZihbYV0sIDFMLCAxTCwgMEwpCgl9",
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
], [
  ["isDyckWord"],
  ["n"],
  "eyA6biB8CgkJd2l0aFJldHVybiB7IDpyZXR1cm4vMSB8CgkJCWxldCBsID0gMEw7CgkJCXsKCQkJCW4gPiAwTAoJCQl9LndoaWxlVHJ1ZSB7CgkJCQlsIDo9IGwgKyAoLTFMIF4gbik7CgkJCQkobCA8IDBMKS5pZlRydWUgewoJCQkJCWZhbHNlLnJldHVybgoJCQkJfTsKCQkJCW4gOj0gbiAvLyAyTAoJCQl9OwoJCQkobCA+IDBMKS5ub3QKCQl9Cgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _withReturn_1(sl.annotateFunction(function (_return_1) {
      sl.splArityCheck(
        _return_1,
        1,
        "Function definition: _return_1",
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
]]);
