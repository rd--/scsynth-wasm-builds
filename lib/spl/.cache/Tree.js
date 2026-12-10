_declareType_6(
  "Tree",
  false,
  "Tree",
  ["@Object", "@Store", "@Equal", "@Do", "@At", "@Indices"],
  ["value", "subTrees"],
  "@Object",
);
_declareMethodList_3(["Tree"], "Tree", [[
  ["Graph", "treeToGraph"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5vZGVJZCA9IDE7CgkJbGV0IHZlcnRleExhYmVscyA9IFtdOwoJCWxldCBsYWJlbGVkVHJlZSA9IHNlbGYuY29sbGVjdCB7IDplYWNoIHwKCQkJbGV0IGFuc3dlciA9IG5vZGVJZCAtPiBlYWNoOwoJCQlub2RlSWQgOj0gbm9kZUlkICsgMTsKCQkJdmVydGV4TGFiZWxzLmFkZCEoZWFjaCk7CgkJCWFuc3dlcgoJCX07CgkJbGV0IGVkZ2VMaXN0ID0gW107CgkJbGFiZWxlZFRyZWUuZG8geyA6aSB8CgkJCWkuc3ViVHJlZXMuY29sbGVjdCB7IDpqIHwKCQkJCWVkZ2VMaXN0LmFkZCEoCgkJCQkJRGlyZWN0ZWRFZGdlKAoJCQkJCQlpLnZhbHVlLmtleSwKCQkJCQkJai52YWx1ZS5rZXkKCQkJCQkpCgkJCQkpCgkJCX0KCQl9OwoJCWxldCBncmFwaCA9IEdyYXBoKGVkZ2VMaXN0KTsKCQlncmFwaC52ZXJ0ZXhMYWJlbHMgOj0gdmVydGV4TGFiZWxzOwoJCWdyYXBoCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _nodeId = 1n;
    let _vertexLabels = [];
    let _labeledTree = _collect_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let _answer = _hyphenMinusGreaterThanSign_2(_nodeId, _each);
        _nodeId = _plusSign_2(_nodeId, 1n);
        _addInPlace_2(_vertexLabels, _each);
        return _answer;
      }, ["each"]),
    );
    let _edgeList = [];
    _do_2(
      _labeledTree,
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _collect_2(
          _subTrees_1(_i),
          sl.annotateFunction(function (_j) {
            /* Statements */
            return _addInPlace_2(
              _edgeList,
              _DirectedEdge_2(_key_1(_value_1(_i)), _key_1(_value_1(_j))),
            );
          }, ["j"]),
        );
      }, ["i"]),
    );
    let _graph = _Graph_1(_edgeList);
    _vertexLabelsMutateInPlace_2(_graph, _vertexLabels);
    return _graph;
  }, ["self"]),
], [
  ["List", "treeToList"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHN1Ykxpc3RzID0gc2VsZi5zdWJUcmVlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQllYWNoLmlzTGVhZi5pZiB7CgkJCQllYWNoLnZhbHVlCgkJCX0gewoJCQkJZWFjaC5MaXN0CgkJCX0KCQl9OwoJCXNlbGYudmFsdWUuaWZOaWwgewoJCQlzdWJMaXN0cwoJCX0gewoJCQlbc2VsZi52YWx1ZV0gKysgc3ViTGlzdHMKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _subLists = _collect_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _isLeaf_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _value_1(_each);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _List_1(_each);
          }, []),
        );
      }, ["each"]),
    );
    return _ifNil_3(
      _value_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _subLists;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _plusSignPlusSign_2([_value_1(_self)], _subLists);
      }, []),
    );
  }, ["self"]),
], [
  ["addChild"],
  ["self", "child"],
  "eyA6c2VsZiA6Y2hpbGQgfAoJCWNoaWxkLmlzVHJlZS5pZiB7CgkJCXNlbGYuc3ViVHJlZXMuYWRkIShjaGlsZCkKCQl9IHsKCQkJc2VsZi5lcnJvcignVHJlZT4+YWRkQ2hpbGQ6IG5vdCB0cmVlJykKCQl9Cgl9",
  sl.annotateFunction(function (_self, _child) {
    /* Statements */
    return _if_3(
      _isTree_1(_child),
      sl.annotateFunction(function () {
        /* Statements */
        return _addInPlace_2(_subTrees_1(_self), _child);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "Tree>>addChild: not tree");
      }, []),
    );
  }, ["self", "child"]),
], [
  ["atIfAbsent"],
  ["self", "index", "ifAbsent/0"],
  "eyA6c2VsZiA6aW5kZXggOmlmQWJzZW50LzAgfAoJCXNlbGYuc3ViVHJlZXMuYXRJZkFic2VudChpbmRleCwgaWZBYnNlbnQvMCkKCX0=",
  sl.annotateFunction(function (_self, _index, _ifAbsent_0) {
    sl.splArityCheck(
      _ifAbsent_0,
      0,
      "Function definition: _self, _index, _ifAbsent_0",
    ); /* Statements */
    return _atIfAbsent_3(_subTrees_1(_self), _index, _ifAbsent_0);
  }, ["self", "index", "ifAbsent/0"]),
], [
  ["collect"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCVRyZWUoCgkJCWFGdW5jdGlvbihzZWxmLnZhbHVlKSwKCQkJc2VsZi5zdWJUcmVlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJZWFjaC5jb2xsZWN0KGFGdW5jdGlvbi8xKQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _Tree_2(
      _aFunction_1(_value_1(_self)),
      _collect_2(
        _subTrees_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _collect_2(_each, _aFunction_1);
        }, ["each"]),
      ),
    );
  }, ["self", "aFunction/1"]),
], [
  ["deepIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZGVlcFdpdGhJbmRpY2VzRG8geyA6dW51c2VkIDppbmRleCB8CgkJCWFuc3dlci5hZGQhKGluZGV4KQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _deepWithIndicesDo_2(
      _self,
      sl.annotateFunction(function (_unused, _index) {
        /* Statements */
        return _addInPlace_2(_answer, _index);
      }, ["unused", "index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["deepWithIndicesDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuZGVlcFdpdGhJbmRpY2VzRG9TdGFydGluZ0F0KFtdLCBhRnVuY3Rpb24vMikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    return _deepWithIndicesDoStartingAt_3(_self, [], _aFunction_2);
  }, ["self", "aFunction/2"]),
], [
  ["deepWithIndicesDoStartingAt"],
  ["self", "i", "aFunction/2"],
  "eyA6c2VsZiA6aSA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYuc3ViVHJlZXMud2l0aEluZGV4RG8geyA6ZWFjaCA6aiB8CgkJCWxldCBpbmRleCA9IGkgKysgW2pdOwoJCQlhRnVuY3Rpb24oZWFjaCwgaW5kZXgpOwoJCQllYWNoLmRlZXBXaXRoSW5kaWNlc0RvU3RhcnRpbmdBdChpbmRleCwgYUZ1bmN0aW9uLzIpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _i, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _i, _aFunction_2",
    ); /* Statements */
    return _withIndexDo_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each, _j) {
        /* Statements */
        let _index = _plusSignPlusSign_2(_i, [_j]);
        _aFunction_2(_each, _index);
        return _deepWithIndicesDoStartingAt_3(_each, _index, _aFunction_2);
      }, ["each", "j"]),
    );
  }, ["self", "i", "aFunction/2"]),
], [
  ["depth"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZXB0aFN0YXJ0aW5nQXQoMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _depthStartingAt_2(_self, 1n);
  }, ["self"]),
], [
  ["depthStartingAt"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCShzZWxmLnNpemUgPSAwKS5pZiB7CgkJCWRlcHRoCgkJfSB7CgkJCXNlbGYuc3ViVHJlZXMuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guZGVwdGhTdGFydGluZ0F0KGRlcHRoICsgMSkKCQkJfS5tYXgKCQl9Cgl9",
  sl.annotateFunction(function (_self, _depth) {
    /* Statements */
    return _if_3(
      _equalsSign_2(_size_1(_self), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _depth;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _max_1(
          _collect_2(
            _subTrees_1(_self),
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _depthStartingAt_2(_each, _plusSign_2(_depth, 1n));
            }, ["each"]),
          ),
        );
      }, []),
    );
  }, ["self", "depth"]),
], [
  ["do"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCWFGdW5jdGlvbihzZWxmKTsKCQlzZWxmLnN1YlRyZWVzLmRvIHsgOmVhY2ggfAoJCQllYWNoLmRvKGFGdW5jdGlvbi8xKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _aFunction_1(_self);
    return _do_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _do_2(_each, _aFunction_1);
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["flatten"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sZWF2ZXMKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _leaves_1(_self);
  }, ["self"]),
], [
  ["graphPlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmVlVG9HcmFwaC5ncmFwaFBsb3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _graphPlot_1(_treeToGraph_1(_self));
  }, ["self"]),
], [
  ["includesValue"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCXNlbGYuYW55U2F0aXNmeSB7IDplYWNoIHwKCQkJZWFjaC52YWx1ZSA9IGFuT2JqZWN0CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _anySatisfy_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _equalsSign_2(_value_1(_each), _anObject);
      }, ["each"]),
    );
  }, ["self", "anObject"]),
], [
  ["indices"],
  ["self"],
  "eyA6c2VsZiB8CgkJMS50byhzZWxmLnNpemUpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _to_2(1n, _size_1(_self));
  }, ["self"]),
], [
  ["isBinaryTree", "isBinary"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdWJUcmVlcy5pc0VtcHR5IHwgewoJCQlzZWxmLnN1YlRyZWVzLnNpemUgPSAyTCAmIHsKCQkJCXNlbGYuc3ViVHJlZXMuYWxsU2F0aXNmeShpc0JpbmFyeVRyZWUvMSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _verticalLine_2(
      _isEmpty_1(_subTrees_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _equalsSign_2(_size_1(_subTrees_1(_self)), 2n),
          sl.annotateFunction(function () {
            /* Statements */
            return _allSatisfy_2(_subTrees_1(_self), _isBinaryTree_1);
          }, []),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["isEqualBy"],
  ["self", "anObject", "aFunction/2"],
  "eyA6c2VsZiA6YW5PYmplY3QgOmFGdW5jdGlvbi8yIHwKCQlhbk9iamVjdC5pc1RyZWUgJiB7CgkJCWFGdW5jdGlvbihzZWxmLnZhbHVlLCBhbk9iamVjdC52YWx1ZSkgJiB7CgkJCQlpc0VxdWFsQnkoc2VsZi5zdWJUcmVlcywgYW5PYmplY3Quc3ViVHJlZXMsIGFGdW5jdGlvbi8yKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _anObject, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _anObject, _aFunction_2",
    ); /* Statements */
    return _ampersand_2(
      _isTree_1(_anObject),
      sl.annotateFunction(function () {
        /* Statements */
        return _ampersand_2(
          _aFunction_2(_value_1(_self), _value_1(_anObject)),
          sl.annotateFunction(function () {
            /* Statements */
            return _isEqualBy_3(
              _subTrees_1(_self),
              _subTrees_1(_anObject),
              _aFunction_2,
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "anObject", "aFunction/2"]),
], [
  ["isLeaf"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdWJUcmVlcy5pc0VtcHR5Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _isEmpty_1(_subTrees_1(_self));
  }, ["self"]),
], [
  ["leafCount"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IDBMOwoJCXNlbGYubGVhdmVzRG8geyA6ZWFjaCB8CgkJCWFuc3dlciA6PSBhbnN3ZXIgKyAxTAoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = 0n;
    _leavesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _answer = _plusSign_2(_answer, 1n);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["leafIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZGVlcFdpdGhJbmRpY2VzRG8geyA6ZWFjaCA6aW5kZXggfAoJCQllYWNoLmlzTGVhZi5pZlRydWUgewoJCQkJYW5zd2VyLmFkZCEoaW5kZXgpCgkJCX0KCQl9OwoJCWFuc3dlcgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _deepWithIndicesDo_2(
      _self,
      sl.annotateFunction(function (_each, _index) {
        /* Statements */
        return _ifTrue_2(
          _isLeaf_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _addInPlace_2(_answer, _index);
          }, []),
        );
      }, ["each", "index"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["leaves"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYubGVhdmVzRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _leavesDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _each);
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["leavesDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWVhY2guaXNMZWFmLmlmVHJ1ZSB7CgkJCQlhRnVuY3Rpb24oZWFjaC52YWx1ZSkKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _ifTrue_2(
          _isLeaf_1(_each),
          sl.annotateFunction(function () {
            /* Statements */
            return _aFunction_1(_value_1(_each));
          }, []),
        );
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["levelOrderDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3ViVHJlZXMuZG8geyA6ZWFjaCB8CgkJCWFGdW5jdGlvbihlYWNoKQoJCX07CgkJc2VsZi5zdWJUcmVlcy5kbyB7IDplYWNoIHwKCQkJZWFjaC5sZXZlbE9yZGVyRG8oYUZ1bmN0aW9uLzEpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _do_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _aFunction_1(_each);
      }, ["each"]),
    );
    return _do_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _levelOrderDo_2(_each, _aFunction_1);
      }, ["each"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["levelOrderTable"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGsgPSBzZWxmLmRlcHRoOwoJCWxldCBhID0geyBbXSB9ICEgazsKCQlzZWxmLndpdGhMZXZlbERvIHsgOnggOmkgfAoJCQlhW2kgKyAxXS5hZGQhKHgudmFsdWUpCgkJfTsKCQlhCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _k = _depth_1(_self);
    let _a = _exclamationMark_2(
      sl.annotateFunction(function () {
        /* Statements */
        return [];
      }, []),
      _k,
    );
    _withLevelDo_2(
      _self,
      sl.annotateFunction(function (_x, _i) {
        /* Statements */
        return _addInPlace_2(_at_2(_a, _plusSign_2(_i, 1n)), _value_1(_x));
      }, ["x", "i"]),
    );
    return _a;
  }, ["self"]),
], [
  ["levelOrderValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCTAudG8oc2VsZi5kZXB0aCAtIDEpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCWFuc3dlci5hZGRBbGwhKHNlbGYubGV2ZWwoW2VhY2hdKS5jb2xsZWN0KHZhbHVlLzEpKQoJCX07CgkJYW5zd2VyCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _collect_2(
      _to_2(0n, _hyphenMinus_2(_depth_1(_self), 1n)),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addAllInPlace_2(
          _answer,
          _collect_2(_level_2(_self, [_each]), _value_1),
        );
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["matulaGoebelNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pc0xlYWYuaWYgewoJCQkxCgkJfSB7CgkJCXNlbGYuc3ViVHJlZXMucHJvZHVjdCB7IDp0IHwKCQkJCXQubWF0dWxhR29lYmVsTnVtYmVyLnByaW1lCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isLeaf_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return 1n;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _product_2(
          _subTrees_1(_self),
          sl.annotateFunction(function (_t) {
            /* Statements */
            return _prime_1(_matulaGoebelNumber_1(_t));
          }, ["t"]),
        );
      }, []),
    );
  }, ["self"]),
], [
  ["postOrderDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3ViVHJlZXMuZG8geyA6ZWFjaCB8CgkJCWVhY2gucG9zdE9yZGVyRG8oYUZ1bmN0aW9uLzEpCgkJfTsKCQlhRnVuY3Rpb24oc2VsZikKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _do_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _postOrderDo_2(_each, _aFunction_1);
      }, ["each"]),
    );
    return _aFunction_1(_self);
  }, ["self", "aFunction/1"]),
], [
  ["postOrderValues"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYucG9zdE9yZGVyRG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gudmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _postOrderDo_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _value_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["reverseDo"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuc3ViVHJlZXMucmV2ZXJzZURvIHsgOmVhY2ggfAoJCQllYWNoLnJldmVyc2VEbyhhRnVuY3Rpb24vMSkKCQl9OwoJCWFGdW5jdGlvbihzZWxmKTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _reverseDo_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _reverseDo_2(_each, _aFunction_1);
      }, ["each"]),
    );
    _aFunction_1(_self);
    return null;
  }, ["self", "aFunction/1"]),
], [
  ["size"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdWJUcmVlcy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_subTrees_1(_self));
  }, ["self"]),
], [
  ["treePlot"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmVlVG9HcmFwaC50cmVlUGxvdAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _treePlot_1(_treeToGraph_1(_self));
  }, ["self"]),
], [
  ["values"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IGFuc3dlciA9IFtdOwoJCXNlbGYuZG8geyA6ZWFjaCB8CgkJCWFuc3dlci5hZGQhKGVhY2gudmFsdWUpCgkJfTsKCQlhbnN3ZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _answer = [];
    _do_2(
      _self,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _addInPlace_2(_answer, _value_1(_each));
      }, ["each"]),
    );
    return _answer;
  }, ["self"]),
], [
  ["withLevelDo"],
  ["self", "aFunction/2", "level"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgOmxldmVsIHwKCQlzZWxmLnN1YlRyZWVzLmRvIHsgOmVhY2ggfAoJCQllYWNoLndpdGhMZXZlbERvKGFGdW5jdGlvbi8yLCBsZXZlbCArIDEpOwoJCQlhRnVuY3Rpb24oZWFjaCwgbGV2ZWwpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_2, _level) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2, _level",
    ); /* Statements */
    return _do_2(
      _subTrees_1(_self),
      sl.annotateFunction(function (_each) {
        /* Statements */
        _withLevelDo_3(_each, _aFunction_2, _plusSign_2(_level, 1n));
        return _aFunction_2(_each, _level);
      }, ["each"]),
    );
  }, ["self", "aFunction/2", "level"]),
], [
  ["withLevelDo"],
  ["self", "aFunction/2"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzIgfAoJCXNlbGYud2l0aExldmVsRG8oYUZ1bmN0aW9uLzIsIDEpOwoJCWFGdW5jdGlvbihzZWxmLCAwKTsKCQluaWwKCX0=",
  sl.annotateFunction(function (_self, _aFunction_2) {
    sl.splArityCheck(
      _aFunction_2,
      2,
      "Function definition: _self, _aFunction_2",
    ); /* Statements */
    _withLevelDo_3(_self, _aFunction_2, 1n);
    _aFunction_2(_self, 0n);
    return null;
  }, ["self", "aFunction/2"]),
]]);
_declareMethodList_3(["@Object"], "Tree", [[
  ["Tree"],
  ["value", "subTrees"],
  "eyA6dmFsdWUgOnN1YlRyZWVzIHwKCQl1bmNoZWNrZWRUcmVlKHZhbHVlLCBzdWJUcmVlcykKCX0=",
  sl.annotateFunction(function (_value, _subTrees) {
    /* Statements */
    return _uncheckedTree_2(_value, _subTrees);
  }, ["value", "subTrees"]),
]]);
_declareMethodList_3(["List"], "Tree", [[
  ["expressionTree"],
  ["self", "anObject"],
  "eyA6c2VsZiA6YW5PYmplY3QgfAoJCVRyZWUoCgkJCWFuT2JqZWN0LAoJCQlzZWxmLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQllYWNoLmlzTGlzdC5pZiB7CgkJCQkJZWFjaC5leHByZXNzaW9uVHJlZShhbk9iamVjdCkKCQkJCX0gewoJCQkJCVRyZWUoZWFjaCwgW10pCgkJCQl9CgkJCX0KCQkpCgl9",
  sl.annotateFunction(function (_self, _anObject) {
    /* Statements */
    return _Tree_2(
      _anObject,
      _collect_2(
        _self,
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _isList_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _expressionTree_2(_each, _anObject);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _Tree_2(_each, []);
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self", "anObject"]),
], [
  ["expressionTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZlsxXS5pc0xpc3QuaWZUcnVlIHsKCQkJc2VsZi5lcnJvcignTGlzdD4+ZXhwcmVzc2lvblRyZWU6IGludmFsaWQgaW5pdGlhbCBpdGVtJykKCQl9OwoJCVRyZWUoCgkJCXNlbGZbMV0sCgkJCXNlbGYuYWxsQnV0Rmlyc3QuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guaXNMaXN0LmlmIHsKCQkJCQllYWNoLmV4cHJlc3Npb25UcmVlCgkJCQl9IHsKCQkJCQlUcmVlKGVhY2gsIFtdKQoJCQkJfQoJCQl9CgkJKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _ifTrue_2(
      _isList_1(_at_2(_self, 1n)),
      sl.annotateFunction(function () {
        /* Statements */
        return _error_2(_self, "List>>expressionTree: invalid initial item");
      }, []),
    );
    return _Tree_2(
      _at_2(_self, 1n),
      _collect_2(
        _allButFirst_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _isList_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _expressionTree_1(_each);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _Tree_2(_each, []);
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Association"], "Tree", [[
  ["rulesTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJVHJlZSgKCQkJc2VsZi5rZXksCgkJCXNlbGYudmFsdWUuY29sbGVjdCB7IDplYWNoIHwKCQkJCWVhY2guaXNBc3NvY2lhdGlvbi5pZiB7CgkJCQkJZWFjaC5ydWxlc1RyZWUKCQkJCX0gewoJCQkJCVRyZWUoZWFjaCwgW10pCgkJCQl9CgkJCX0KCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _Tree_2(
      _key_1(_self),
      _collect_2(
        _value_1(_self),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _if_3(
            _isAssociation_1(_each),
            sl.annotateFunction(function () {
              /* Statements */
              return _rulesTree_1(_each);
            }, []),
            sl.annotateFunction(function () {
              /* Statements */
              return _Tree_2(_each, []);
            }, []),
          );
        }, ["each"]),
      ),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Integer", "@SmallInteger"], "Tree", [[
  ["calkinWilfTree"],
  ["n", "r"],
  "eyA6biA6ciB8CgkJbi51bmZvbGRUcmVlKHIpIHsgOmVhY2ggfAoJCQlsZXQgW2EsIGJdID0gW2VhY2gubnVtZXJhdG9yLCBlYWNoLmRlbm9taW5hdG9yXTsKCQkJW0ZyYWN0aW9uKGEsIGEgKyBiKSwgRnJhY3Rpb24oYSArIGIsIGIpXQoJCX0KCX0=",
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    return _unfoldTree_3(
      _n,
      _r,
      sl.annotateFunction(function (_each) {
        /* Statements */
        let __SplVar1 = _assertIsOfSize_2([
          _numerator_1(_each),
          _denominator_1(_each),
        ], 2n);
        let _a = _at_2(__SplVar1, 1n);
        let _b = _at_2(__SplVar1, 2n);
        return [
          _Fraction_2(_a, _plusSign_2(_a, _b)),
          _Fraction_2(_plusSign_2(_a, _b), _b),
        ];
      }, ["each"]),
    );
  }, ["n", "r"]),
], [
  ["calkinWilfTree"],
  ["n"],
  "eyA6biB8CgkJbi5jYWxraW5XaWxmVHJlZSgxLzEpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _calkinWilfTree_2(_n, _Fraction_2(1n, 1n));
  }, ["n"]),
], [
  ["completeKaryTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IGYgPSB7IDpuIDprIHwKCQkJKG4gPD0gMikuaWYgewoJCQkJTGlzdChrLCBuaWwpCgkJCX0gewoJCQkJeyBmKG4gLSAxLCBrKSB9ICEgawoJCQl9CgkJfTsKCQlmKG4sIGspLmV4cHJlc3Npb25UcmVlKG5pbCkKCX0=",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _f_2 = sl.annotateFunction(function (_n, _k) {
      /* Statements */
      return _if_3(
        _lessThanSignEqualsSign_2(_n, 2n),
        sl.annotateFunction(function () {
          /* Statements */
          return _List_2(_k, null);
        }, []),
        sl.annotateFunction(function () {
          /* Statements */
          return _exclamationMark_2(
            sl.annotateFunction(function () {
              /* Statements */
              return _f_2(_hyphenMinus_2(_n, 1n), _k);
            }, []),
            _k,
          );
        }, []),
      );
    }, ["n", "k"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    return _expressionTree_2(_f_2(_n, _k), null);
  }, ["n", "k"]),
], [
  ["fareyTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJKHNlbGYgKyAxKQoJCS5zdGVybkJyb2NvdFRyZWUKCQkuc3ViVHJlZXMKCQkuZmlyc3QKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _first_1(_subTrees_1(_sternBrocotTree_1(_plusSign_2(_self, 1n))));
  }, ["self"]),
], [
  ["karyTree"],
  ["n", "k"],
  "eyA6biA6ayB8CgkJbGV0IHQgPSBUcmVlKG5pbCwgW10pOwoJCWxldCBmID0geyA6bCA6aSB8CgkJCXQubGV2ZWwoW2xdKS5kbyB7IDplYWNoIHwKCQkJCSgKCQkJCQkoaSA+IDApICYgewoJCQkJCQllYWNoLmlzTGVhZgoJCQkJCX0KCQkJCSkuaWZUcnVlIHsKCQkJCQlsZXQgaiA9IGkubWluKGspOwoJCQkJCWVhY2guc3ViVHJlZXMgOj0geyBUcmVlKG5pbCwgW10pIH0gISBqOwoJCQkJCWkgOj0gaSAtIGoKCQkJCX0KCQkJfTsKCQkJKGkgPiAwKS5pZlRydWUgewoJCQkJZihsICsgMSwgaSkKCQkJfQoJCX07CgkJZigwLCBuIC0gMSk7CgkJdAoJfQ==",
  sl.annotateFunction(function (_n, _k) {
    /* Statements */
    let _t = _Tree_2(null, []);
    let _f_2 = sl.annotateFunction(function (_l, _i) {
      /* Statements */
      _do_2(
        _level_2(_t, [_l]),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _ampersand_2(
              _greaterThanSign_2(_i, 0n),
              sl.annotateFunction(function () {
                /* Statements */
                return _isLeaf_1(_each);
              }, []),
            ),
            sl.annotateFunction(function () {
              /* Statements */
              let _j = _min_2(_i, _k);
              _subTreesMutateInPlace_2(
                _each,
                _exclamationMark_2(
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _Tree_2(null, []);
                  }, []),
                  _j,
                ),
              );
              return _i = _hyphenMinus_2(_i, _j);
            }, []),
          );
        }, ["each"]),
      );
      return _ifTrue_2(
        _greaterThanSign_2(_i, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _f_2(_plusSign_2(_l, 1n), _i);
        }, []),
      );
    }, ["l", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    _f_2(0n, _hyphenMinus_2(_n, 1n));
    return _t;
  }, ["n", "k"]),
], [
  ["keplerTree"],
  ["depth"],
  "eyA6ZGVwdGggfAoJCWRlcHRoLnVuZm9sZFRyZWUoMS8xKSB7IDplYWNoIHwKCQkJKGVhY2ggPSAxLzEpLmlmIHsKCQkJCVsxLzJdCgkJCX0gewoJCQkJbGV0IG4gPSBlYWNoLm51bWVyYXRvcjsKCQkJCWxldCBkID0gZWFjaC5kZW5vbWluYXRvcjsKCQkJCWxldCB6ID0gbiArIGQ7CgkJCQlbRnJhY3Rpb24obiwgeiksIEZyYWN0aW9uKGQsIHopXQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_depth) {
    /* Statements */
    return _unfoldTree_3(
      _depth,
      _Fraction_2(1n, 1n),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _if_3(
          _equalsSign_2(_each, _Fraction_2(1n, 1n)),
          sl.annotateFunction(function () {
            /* Statements */
            return [_Fraction_2(1n, 2n)];
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            let _n = _numerator_1(_each);
            let _d = _denominator_1(_each);
            let _z = _plusSign_2(_n, _d);
            return [_Fraction_2(_n, _z), _Fraction_2(_d, _z)];
          }, []),
        );
      }, ["each"]),
    );
  }, ["depth"]),
], [
  ["matulaGoebelTree"],
  ["n"],
  "eyA6biB8CgkJbGV0IHAgPSBuLnByaW1lRmFjdG9ycy5wcmltZVBpOwoJCVRyZWUobiwgcC5jb2xsZWN0KG1hdHVsYUdvZWJlbFRyZWUvMSkpCgl9",
  sl.annotateFunction(function (_n) {
    /* Statements */
    let _p = _primePi_1(_primeFactors_1(_n));
    return _Tree_2(_n, _collect_2(_p, _matulaGoebelTree_1));
  }, ["n"]),
], [
  ["sternBrocotTree"],
  ["n", "r"],
  "eyA6biA6ciB8CgkJbi51bmZvbGRUcmVlKHIpIHsgOmVhY2ggfAoJCQllYWNoLnN0ZXJuQnJvY290Q2hpbGRyZW4KCQl9Cgl9",
  sl.annotateFunction(function (_n, _r) {
    /* Statements */
    return _unfoldTree_3(
      _n,
      _r,
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _sternBrocotChildren_1(_each);
      }, ["each"]),
    );
  }, ["n", "r"]),
], [
  ["sternBrocotTree"],
  ["n"],
  "eyA6biB8CgkJbi5zdGVybkJyb2NvdFRyZWUoMS8xKQoJfQ==",
  sl.annotateFunction(function (_n) {
    /* Statements */
    return _sternBrocotTree_2(_n, _Fraction_2(1n, 1n));
  }, ["n"]),
], [
  ["unfoldTree"],
  ["anInteger", "anObject", "aFunction/1"],
  "eyA6YW5JbnRlZ2VyIDphbk9iamVjdCA6YUZ1bmN0aW9uLzEgfAoJCShhbkludGVnZXIgPD0gMSkuaWYgewoJCQlUcmVlKGFuT2JqZWN0LCBbXSkKCQl9IHsKCQkJbGV0IGNoaWxkcmVuID0gYUZ1bmN0aW9uKGFuT2JqZWN0KTsKCQkJVHJlZSgKCQkJCWFuT2JqZWN0LAoJCQkJY2hpbGRyZW4uY29sbGVjdCB7IDplYWNoIHwKCQkJCQkoYW5JbnRlZ2VyIC0gMSkudW5mb2xkVHJlZShlYWNoLCBhRnVuY3Rpb24vMSkKCQkJCX0KCQkJKQoJCX0KCX0=",
  sl.annotateFunction(function (_anInteger, _anObject, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _anInteger, _anObject, _aFunction_1",
    ); /* Statements */
    return _if_3(
      _lessThanSignEqualsSign_2(_anInteger, 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _Tree_2(_anObject, []);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        let _children = _aFunction_1(_anObject);
        return _Tree_2(
          _anObject,
          _collect_2(
            _children,
            sl.annotateFunction(function (_each) {
              /* Statements */
              return _unfoldTree_3(
                _hyphenMinus_2(_anInteger, 1n),
                _each,
                _aFunction_1,
              );
            }, ["each"]),
          ),
        );
      }, []),
    );
  }, ["anInteger", "anObject", "aFunction/1"]),
]]);
_declareMethodList_3(["List"], "Tree", [[
  ["coprimeTree"],
  ["self", "depth"],
  "eyA6c2VsZiA6ZGVwdGggfAoJCWRlcHRoLnVuZm9sZFRyZWUoc2VsZikgeyA6cCB8CgkJCWxldCBbbSwgbl0gPSBwOwoJCQlbCgkJCQlbMiAqIG0gLSBuLCBtXSwKCQkJCVsyICogbSArIG4sIG1dLAoJCQkJW20gKyAoMiAqIG4pLCBuXQoJCQldCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _depth) {
    /* Statements */
    return _unfoldTree_3(
      _depth,
      _self,
      sl.annotateFunction(function (_p) {
        /* Statements */
        let __SplVar2 = _assertIsOfSize_2(_p, 2n);
        let _m = _at_2(__SplVar2, 1n);
        let _n = _at_2(__SplVar2, 2n);
        return [[_hyphenMinus_2(_asterisk_2(2n, _m), _n), _m], [
          _plusSign_2(_asterisk_2(2n, _m), _n),
          _m,
        ], [_plusSign_2(_m, _asterisk_2(2n, _n)), _n]];
      }, ["p"]),
    );
  }, ["self", "depth"]),
]]);
_declareMethodList_3(["Function"], "Tree", [[
  ["nestTree"],
  ["aFunction/1", "aTree", "depth"],
  "eyA6YUZ1bmN0aW9uLzEgOmFUcmVlIDpkZXB0aCB8CgkJKGRlcHRoID0gMCkuaWYgewoJCQlhVHJlZQoJCX0gewoJCQlhVHJlZS5pc0xlYWYuaWYgewoJCQkJVHJlZSgKCQkJCQlhVHJlZS52YWx1ZSwKCQkJCQlhRnVuY3Rpb24oYVRyZWUudmFsdWUpLmNvbGxlY3QgeyA6ZWFjaCB8CgkJCQkJCVRyZWUoZWFjaCwgW10pCgkJCQkJfQoJCQkJKQoJCQl9IHsKCQkJCW5lc3RUcmVlKAoJCQkJCWFGdW5jdGlvbi8xLAoJCQkJCVRyZWUoCgkJCQkJCWFUcmVlLnZhbHVlLAoJCQkJCQlhVHJlZS5zdWJUcmVlcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCQkJbmVzdFRyZWUoYUZ1bmN0aW9uLzEsIGVhY2gsIDEpCgkJCQkJCX0KCQkJCQkpLAoJCQkJCWRlcHRoIC0gMQoJCQkJKQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_aFunction_1, _aTree, _depth) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _aFunction_1, _aTree, _depth",
    ); /* Statements */
    return _if_3(
      _equalsSign_2(_depth, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _aTree;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isLeaf_1(_aTree),
          sl.annotateFunction(function () {
            /* Statements */
            return _Tree_2(
              _value_1(_aTree),
              _collect_2(
                _aFunction_1(_value_1(_aTree)),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _Tree_2(_each, []);
                }, ["each"]),
              ),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _nestTree_3(
              _aFunction_1,
              _Tree_2(
                _value_1(_aTree),
                _collect_2(
                  _subTrees_1(_aTree),
                  sl.annotateFunction(function (_each) {
                    /* Statements */
                    return _nestTree_3(_aFunction_1, _each, 1n);
                  }, ["each"]),
                ),
              ),
              _hyphenMinus_2(_depth, 1n),
            );
          }, []),
        );
      }, []),
    );
  }, ["aFunction/1", "aTree", "depth"]),
]]);
_declareMethodList_3(["@RandomNumberGenerator"], "Tree", [[
  ["randomTree"],
  ["r", "n"],
  "eyA6ciA6biB8CgkJbGV0IHAgPSBuLmlvdGEuZmlzaGVyWWF0ZXNTaHVmZmxlIShyKTsKCQlsZXQgdCA9IFRyZWUocC5yZW1vdmVGaXJzdCEsIFtdKTsKCQlsZXQgZiA9IHsgOmwgOmkgfAoJCQl0LmxldmVsKFtsXSkuZG8geyA6ZWFjaCB8CgkJCQkoaSA+IDApLmlmVHJ1ZSB7CgkJCQkJbGV0IGogPSByLnJhbmRvbVNtYWxsSW50ZWdlcihbMSwgaV0sIFtdKTsKCQkJCQllYWNoLnN1YlRyZWVzIDo9IHAucmVtb3ZlRmlyc3QhKGopLmNvbGxlY3QgeyA6bSB8IFRyZWUobSwgW10pIH07CgkJCQkJaSA6PSBpIC0gagoJCQkJfQoJCQl9OwoJCQkoaSA+IDApLmlmVHJ1ZSB7CgkJCQlmKGwgKyAxLCBpKQoJCQl9CgkJfTsKCQlmKDAsIG4gLSAxKTsKCQl0Cgl9",
  sl.annotateFunction(function (_r, _n) {
    /* Statements */
    let _p = _fisherYatesShuffleInPlace_2(_iota_1(_n), _r);
    let _t = _Tree_2(_removeFirstInPlace_1(_p), []);
    let _f_2 = sl.annotateFunction(function (_l, _i) {
      /* Statements */
      _do_2(
        _level_2(_t, [_l]),
        sl.annotateFunction(function (_each) {
          /* Statements */
          return _ifTrue_2(
            _greaterThanSign_2(_i, 0n),
            sl.annotateFunction(function () {
              /* Statements */
              let _j = _randomSmallInteger_3(_r, [1n, _i], []);
              _subTreesMutateInPlace_2(
                _each,
                _collect_2(
                  _removeFirstInPlace_2(_p, _j),
                  sl.annotateFunction(function (_m) {
                    /* Statements */
                    return _Tree_2(_m, []);
                  }, ["m"]),
                ),
              );
              return _i = _hyphenMinus_2(_i, _j);
            }, []),
          );
        }, ["each"]),
      );
      return _ifTrue_2(
        _greaterThanSign_2(_i, 0n),
        sl.annotateFunction(function () {
          /* Statements */
          return _f_2(_plusSign_2(_l, 1n), _i);
        }, []),
      );
    }, ["l", "i"]);
    sl.splArityCheck(_f_2, 2, "Initializer: _f_2");
    _f_2(0n, _hyphenMinus_2(_n, 1n));
    return _t;
  }, ["r", "n"]),
]]);
_declareMethodList_3(["@Collection"], "Tree", [[
  ["matulaGoebelNumber"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1hdHVsYUdvZWJlbE51bWJlci8xKQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _matulaGoebelNumber_1);
  }, ["self"]),
], [
  ["matulaGoebelTree"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb2xsZWN0KG1hdHVsYUdvZWJlbFRyZWUvMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(_self, _matulaGoebelTree_1);
  }, ["self"]),
]]);
