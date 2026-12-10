/*  Requires: Benchmark  */

_declareType_6("BasicBlockEdge", false, "HavlakBenchmark", ["@Object"], [
  "from",
  "to",
], null);
_declareMethodList_3(["BasicBlockEdge"], "HavlakBenchmark", [[
  ["initializeInPlace"],
  ["self", "cfg", "fromName", "toName"],
  "eyA6c2VsZiA6Y2ZnIDpmcm9tTmFtZSA6dG9OYW1lIHwKCQlzZWxmLmZyb20gOj0gY2ZnLmNyZWF0ZU5vZGUoZnJvbU5hbWUpOwoJCXNlbGYudG8gOj0gY2ZnLmNyZWF0ZU5vZGUodG9OYW1lKTsKCQlzZWxmLmZyb20uYWRkT3V0RWRnZShzZWxmLnRvKTsKCQlzZWxmLnRvLmFkZEluRWRnZShzZWxmLmZyb20pOwoJCWNmZy5hZGRFZGdlKHNlbGYpOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self, _cfg, _fromName, _toName) {
    /* Statements */
    _fromMutateInPlace_2(_self, _createNode_2(_cfg, _fromName));
    _toMutateInPlace_2(_self, _createNode_2(_cfg, _toName));
    _addOutEdge_2(_from_1(_self), _to_1(_self));
    _addInEdge_2(_to_1(_self), _from_1(_self));
    _addEdge_2(_cfg, _self);
    return _self;
  }, ["self", "cfg", "fromName", "toName"]),
]]);
_declareType_6("BasicBlock", false, "HavlakBenchmark", ["@Object"], [
  "inEdges",
  "outEdges",
  "name",
], null);
_declareMethodList_3(["BasicBlock"], "HavlakBenchmark", [[
  ["equalsSign"],
  ["self", "other"],
  "eyA6c2VsZiA6b3RoZXIgfAoJCXNlbGYubmFtZSA9IG90aGVyLm5hbWUKCX0=",
  sl.annotateFunction(function (_self, _other) {
    /* Statements */
    return _equalsSign_2(_name_1(_self), _name_1(_other));
  }, ["self", "other"]),
], [
  ["addInEdge"],
  ["self", "from"],
  "eyA6c2VsZiA6ZnJvbSB8CgkJc2VsZi5pbkVkZ2VzLmFkZExhc3QhKGZyb20pCgl9",
  sl.annotateFunction(function (_self, _from) {
    /* Statements */
    return _addLastInPlace_2(_inEdges_1(_self), _from);
  }, ["self", "from"]),
], [
  ["addOutEdge"],
  ["self", "to"],
  "eyA6c2VsZiA6dG8gfAoJCXNlbGYub3V0RWRnZXMuYWRkTGFzdCEodG8pCgl9",
  sl.annotateFunction(function (_self, _to) {
    /* Statements */
    return _addLastInPlace_2(_outEdges_1(_self), _to);
  }, ["self", "to"]),
], [
  ["initializeInPlace"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJc2VsZi5pbkVkZ2VzIDo9IFtdOwoJCXNlbGYub3V0RWRnZXMgOj0gW107CgkJc2VsZi5uYW1lIDo9IG5hbWU7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    _inEdgesMutateInPlace_2(_self, []);
    _outEdgesMutateInPlace_2(_self, []);
    _nameMutateInPlace_2(_self, _name);
    return _self;
  }, ["self", "name"]),
], [
  ["isImmediate"],
  ["unused"],
  "eyA6dW51c2VkIHwKCQl0cnVlCgl9",
  sl.annotateFunction(function (_unused) {
    /* Statements */
    return true;
  }, ["unused"]),
], [
  ["numPred"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5pbkVkZ2VzLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_inEdges_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Integer"], "HavlakBenchmark", [[
  ["BasicBlock"],
  ["self"],
  "eyA6c2VsZiB8CgkJbmV3QmFzaWNCbG9jaygpLmluaXRpYWxpemUhKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _initializeInPlace_2(_newBasicBlock_0(), _self);
  }, ["self"]),
]]);
_declareType_6("ControlFlowGraph", false, "HavlakBenchmark", ["@Object"], [
  "basicBlockMap",
  "startNode",
  "edgeList",
], null);
_declareMethodList_3(["ControlFlowGraph"], "HavlakBenchmark", [[
  ["addEdge"],
  ["self", "edge"],
  "eyA6c2VsZiA6ZWRnZSB8CgkJc2VsZi5lZGdlTGlzdC5hZGRMYXN0IShlZGdlKQoJfQ==",
  sl.annotateFunction(function (_self, _edge) {
    /* Statements */
    return _addLastInPlace_2(_edgeList_1(_self), _edge);
  }, ["self", "edge"]),
], [
  ["basicBlocks"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iYXNpY0Jsb2NrTWFwCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _basicBlockMap_1(_self);
  }, ["self"]),
], [
  ["createNode"],
  ["self", "name"],
  "eyA6c2VsZiA6bmFtZSB8CgkJbGV0IG5vZGUgPSBuaWw7CgkJc2VsZi5iYXNpY0Jsb2NrTWFwLmluY2x1ZGVzSW5kZXgobmFtZSkuaWYgewoJCQlub2RlIDo9IHNlbGYuYmFzaWNCbG9ja01hcFtuYW1lXQoJCX0gewoJCQlub2RlIDo9IEJhc2ljQmxvY2sobmFtZSk7CgkJCXNlbGYuYmFzaWNCbG9ja01hcC5leHRlbmQhKG5hbWUsIG5pbCk7IC8qIGdyb3cgYXJyYXkgKi8KCQkJc2VsZi5iYXNpY0Jsb2NrTWFwW25hbWVdIDo9IG5vZGUKCQl9OwoJCShzZWxmLm51bU5vZGVzID09IDEpLmlmVHJ1ZSB7CgkJCXNlbGYuc3RhcnROb2RlIDo9IG5vZGUKCQl9OwoJCW5vZGUKCX0=",
  sl.annotateFunction(function (_self, _name) {
    /* Statements */
    let _node = null;
    _if_3(
      _includesIndex_2(_basicBlockMap_1(_self), _name),
      sl.annotateFunction(function () {
        /* Statements */
        return _node = _at_2(_basicBlockMap_1(_self), _name);
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _node = _BasicBlock_1(_name);
        _extendInPlace_3(_basicBlockMap_1(_self), _name, null);
        return _putInPlace_3(_basicBlockMap_1(_self), _name, _node);
      }, []),
    );
    _ifTrue_2(
      _equalsSignEqualsSign_2(_numNodes_1(_self), 1n),
      sl.annotateFunction(function () {
        /* Statements */
        return _startNodeMutateInPlace_2(_self, _node);
      }, []),
    );
    return _node;
  }, ["self", "name"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iYXNpY0Jsb2NrTWFwIDo9IFtdOwoJCXNlbGYuZWRnZUxpc3QgOj0gW107CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _basicBlockMapMutateInPlace_2(_self, []);
    _edgeListMutateInPlace_2(_self, []);
    return _self;
  }, ["self"]),
], [
  ["numNodes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5iYXNpY0Jsb2NrTWFwLnNpemUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_basicBlockMap_1(_self));
  }, ["self"]),
], [
  ["startBasicBlock"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zdGFydE5vZGUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _startNode_1(_self);
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "HavlakBenchmark", [[
  ["ControlFlowGraph"],
  [],
  "ewoJCW5ld0NvbnRyb2xGbG93R3JhcGgoKS5pbml0aWFsaXplIQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newControlFlowGraph_0());
  }, []),
]]);
_declareMethodList_3(["ControlFlowGraph"], "HavlakBenchmark", [[
  ["BasicBlockEdge"],
  ["self", "fromName", "toName"],
  "eyA6c2VsZiA6ZnJvbU5hbWUgOnRvTmFtZSB8CgkJbmV3QmFzaWNCbG9ja0VkZ2UoKS5pbml0aWFsaXplIShzZWxmLCBmcm9tTmFtZSwgdG9OYW1lKQoJfQ==",
  sl.annotateFunction(function (_self, _fromName, _toName) {
    /* Statements */
    return _initializeInPlace_4(
      _newBasicBlockEdge_0(),
      _self,
      _fromName,
      _toName,
    );
  }, ["self", "fromName", "toName"]),
]]);
_declareType_6("HavlakLoopFinder", false, "HavlakBenchmark", ["@Object"], [
  "cfg",
  "lsg",
  "nonBackPreds",
  "backPreds",
  "number",
  "maxSize",
  "header",
  "type",
  "last",
  "nodes",
], null);
_declareMethodList_3(["HavlakLoopFinder"], "HavlakBenchmark", [[
  ["doDFSCurrent"],
  ["self", "currentNode", "current"],
  "eyA6c2VsZiA6Y3VycmVudE5vZGUgOmN1cnJlbnQgfAoJCWxldCBsYXN0SWQgPSBuaWw7CgkJbGV0IG91dGVyQmxvY2tzID0gbmlsOwoJCXNlbGYubm9kZXNbY3VycmVudF0uaW5pdE5vZGVEZnMoY3VycmVudE5vZGUsIGN1cnJlbnQpOwoJCXNlbGYubnVtYmVyW2N1cnJlbnROb2RlXSA6PSBjdXJyZW50OwoJCWxhc3RJZCA6PSBjdXJyZW50OwoJCW91dGVyQmxvY2tzIDo9IGN1cnJlbnROb2RlLm91dEVkZ2VzOwoJCTEudG9EbyhvdXRlckJsb2Nrcy5zaXplKSB7IDppIHwKCQkJbGV0IHRhcmdldCA9IG91dGVyQmxvY2tzW2ldOwoJCQkoc2VsZi5udW1iZXJbdGFyZ2V0XSA9IHNlbGYudW52aXNpdGVkKS5pZlRydWUgewoJCQkJbGFzdElkIDo9IHNlbGYuZG9ERlNDdXJyZW50KHRhcmdldCwgbGFzdElkICsgMSkKCQkJfQoJCX07CgkJc2VsZi5sYXN0W2N1cnJlbnRdIDo9IGxhc3RJZDsKCQlsYXN0SWQKCX0=",
  sl.annotateFunction(function (_self, _currentNode, _current) {
    /* Statements */
    let _lastId = null;
    let _outerBlocks = null;
    _initNodeDfs_3(_at_2(_nodes_1(_self), _current), _currentNode, _current);
    _putInPlace_3(_number_1(_self), _currentNode, _current);
    _lastId = _current;
    _outerBlocks = _outEdges_1(_currentNode);
    _toDo_3(
      1n,
      _size_1(_outerBlocks),
      sl.annotateFunction(function (_i) {
        /* Statements */
        let _target = _at_2(_outerBlocks, _i);
        return _ifTrue_2(
          _equalsSign_2(_at_2(_number_1(_self), _target), _unvisited_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            return _lastId = _doDFSCurrent_3(
              _self,
              _target,
              _plusSign_2(_lastId, 1n),
            );
          }, []),
        );
      }, ["i"]),
    );
    _putInPlace_3(_last_1(_self), _current, _lastId);
    return _lastId;
  }, ["self", "currentNode", "current"]),
], [
  ["findLoops"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZmcuc3RhcnRCYXNpY0Jsb2NrLmlzTmlsLmlmIHsKCQkJc2VsZgoJCX0gewoJCQl3aXRoUmV0dXJuIHsgOnJldHVybi8xIHwKCQkJCWxldCBzaXplID0gc2VsZi5jZmcubnVtTm9kZXM7CgkJCQlzZWxmLm5vbkJhY2tQcmVkcy5yZW1vdmVBbGwhOwoJCQkJc2VsZi5iYWNrUHJlZHMucmVtb3ZlQWxsITsKCQkJCXNlbGYubnVtYmVyLnJlbW92ZUFsbCE7CgkJCQkoc2l6ZSA+IHNlbGYubWF4U2l6ZSkuaWZUcnVlIHsKCQkJCQlzZWxmLmhlYWRlciA6PSBMaXN0KHNpemUsIG5pbCk7CgkJCQkJc2VsZi50eXBlIDo9IExpc3Qoc2l6ZSwgbmlsKTsKCQkJCQlzZWxmLmxhc3QgOj0gTGlzdChzaXplLCBuaWwpOwoJCQkJCXNlbGYubm9kZXMgOj0gTGlzdChzaXplLCBuaWwpOwoJCQkJCXNlbGYubWF4U2l6ZSA6PSBzaXplCgkJCQl9OwoJCQkJMS50b0RvKHNpemUpIHsgOmkgfAoJCQkJCXNlbGYubm9uQmFja1ByZWRzLmFkZExhc3QhKElkZW50aXR5U2V0KCkpOwoJCQkJCXNlbGYuYmFja1ByZWRzLmFkZExhc3QhKFtdKTsKCQkJCQlzZWxmLm5vZGVzW2ldIDo9IFVuaW9uRmluZE5vZGUoKQoJCQkJfTsKCQkJCXNlbGYuaW5pdEFsbE5vZGVzOwoJCQkJc2VsZi5pZGVudGlmeUVkZ2VzKHNpemUpOwoJCQkJc2VsZi5oZWFkZXJbMV0gOj0gMTsKCQkJCXNpemUudG9CeURvKDEsIC0xKSB7IDp3IHwKCQkJCQlsZXQgbm9kZVBvb2wgPSBbXTsKCQkJCQlsZXQgbm9kZVcgPSBzZWxmLm5vZGVzW3ddLmJiOwoJCQkJCW5vZGVXLmlzTm90TmlsLmlmVHJ1ZSB7CgkJCQkJCWxldCB3b3JrTGlzdCA9IFtdOwoJCQkJCQlzZWxmLnN0ZXBETm9kZVBvb2wodywgbm9kZVBvb2wpOwoJCQkJCQlub2RlUG9vbC5kbyB7IDpuaXRlciB8CgkJCQkJCQl3b3JrTGlzdC5hZGRMYXN0IShuaXRlcikKCQkJCQkJfTsKCQkJCQkJKG5vZGVQb29sLnNpemUgIT0gMCkuaWZUcnVlIHsKCQkJCQkJCXNlbGYudHlwZVt3XSA6PSAnQkJSZWR1Y2libGUnCgkJCQkJCX07CgkJCQkJCXsKCQkJCQkJCXdvcmtMaXN0LmlzRW1wdHkKCQkJCQkJfS53aGlsZUZhbHNlIHsKCQkJCQkJCWxldCB4ID0gd29ya0xpc3QucmVtb3ZlRmlyc3QhOwoJCQkJCQkJbGV0IG5vbkJhY2tTaXplID0gc2VsZi5ub25CYWNrUHJlZHNbeC5kZnNOdW1iZXJdLnNpemU7CgkJCQkJCQkobm9uQmFja1NpemUgPiBzZWxmLm1heE5vbkJhY2tQcmVkcykuaWZUcnVlIHsKCQkJCQkJCQlzZWxmLnJldHVybgoJCQkJCQkJfTsKCQkJCQkJCXNlbGYuc3RlcEVQcm9jZXNzTm9uQmFja1ByZWRzTm9kZVBvb2xXb3JrTGlzdFgodywgbm9kZVBvb2wsIHdvcmtMaXN0LCB4KQoJCQkJCQl9OwoJCQkJCQkobm9kZVBvb2wuc2l6ZSA+IDAgfCB7CgkJCQkJCQlzZWxmLnR5cGVbd10gPSAnQkJTZWxmJwoJCQkJCQl9KS5pZlRydWUgewoJCQkJCQkJbGV0IGxvb3AgPSBzZWxmLmxzZy5jcmVhdGVOZXdMb29wUmVkdWNpYmxlKG5vZGVXLCBzZWxmLnR5cGVbd10gIT0gJ0JCSXJyZWR1Y2libGUnKTsKCQkJCQkJCXNlbGYuc2V0TG9vcEF0dHJpYnV0ZU5vZGVQb29sTG9vcCh3LCBub2RlUG9vbCwgbG9vcCkKCQkJCQkJfQoJCQkJCX0KCQkJCX0KCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isNil_1(_startBasicBlock_1(_cfg_1(_self))),
      sl.annotateFunction(function () {
        /* Statements */
        return _self;
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _withReturn_1(sl.annotateFunction(function (_return_1) {
          sl.splArityCheck(
            _return_1,
            1,
            "Function definition: _return_1",
          ); /* Statements */
          let _size = _numNodes_1(_cfg_1(_self));
          _removeAllInPlace_1(_nonBackPreds_1(_self));
          _removeAllInPlace_1(_backPreds_1(_self));
          _removeAllInPlace_1(_number_1(_self));
          _ifTrue_2(
            _greaterThanSign_2(_size, _maxSize_1(_self)),
            sl.annotateFunction(function () {
              /* Statements */
              _headerMutateInPlace_2(_self, _List_2(_size, null));
              _typeMutateInPlace_2(_self, _List_2(_size, null));
              _lastMutateInPlace_2(_self, _List_2(_size, null));
              _nodesMutateInPlace_2(_self, _List_2(_size, null));
              return _maxSizeMutateInPlace_2(_self, _size);
            }, []),
          );
          _toDo_3(
            1n,
            _size,
            sl.annotateFunction(function (_i) {
              /* Statements */
              _addLastInPlace_2(_nonBackPreds_1(_self), _IdentitySet_0());
              _addLastInPlace_2(_backPreds_1(_self), []);
              return _putInPlace_3(_nodes_1(_self), _i, _UnionFindNode_0());
            }, ["i"]),
          );
          _initAllNodes_1(_self);
          _identifyEdges_2(_self, _size);
          _putInPlace_3(_header_1(_self), 1n, 1n);
          return _toByDo_4(
            _size,
            1n,
            -1n,
            sl.annotateFunction(function (_w) {
              /* Statements */
              let _nodePool = [];
              let _nodeW = _bb_1(_at_2(_nodes_1(_self), _w));
              return _ifTrue_2(
                _isNotNil_1(_nodeW),
                sl.annotateFunction(function () {
                  /* Statements */
                  let _workList = [];
                  _stepDNodePool_3(_self, _w, _nodePool);
                  _do_2(
                    _nodePool,
                    sl.annotateFunction(function (_niter) {
                      /* Statements */
                      return _addLastInPlace_2(_workList, _niter);
                    }, ["niter"]),
                  );
                  _ifTrue_2(
                    _exclamationMarkEqualsSign_2(_size_1(_nodePool), 0n),
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _putInPlace_3(_type_1(_self), _w, "BBReducible");
                    }, []),
                  );
                  _whileFalse_2(
                    sl.annotateFunction(function () {
                      /* Statements */
                      return _isEmpty_1(_workList);
                    }, []),
                    sl.annotateFunction(function () {
                      /* Statements */
                      let _x = _removeFirstInPlace_1(_workList);
                      let _nonBackSize = _size_1(
                        _at_2(_nonBackPreds_1(_self), _dfsNumber_1(_x)),
                      );
                      _ifTrue_2(
                        _greaterThanSign_2(
                          _nonBackSize,
                          _maxNonBackPreds_1(_self),
                        ),
                        sl.annotateFunction(function () {
                          /* Statements */
                          return _return_1(_self);
                        }, []),
                      );
                      return _stepEProcessNonBackPredsNodePoolWorkListX_5(
                        _self,
                        _w,
                        _nodePool,
                        _workList,
                        _x,
                      );
                    }, []),
                  );
                  return _ifTrue_2(
                    _verticalLine_2(
                      _greaterThanSign_2(_size_1(_nodePool), 0n),
                      sl.annotateFunction(function () {
                        /* Statements */
                        return _equalsSign_2(
                          _at_2(_type_1(_self), _w),
                          "BBSelf",
                        );
                      }, []),
                    ),
                    sl.annotateFunction(function () {
                      /* Statements */
                      let _loop = _createNewLoopReducible_3(
                        _lsg_1(_self),
                        _nodeW,
                        _exclamationMarkEqualsSign_2(
                          _at_2(_type_1(_self), _w),
                          "BBIrreducible",
                        ),
                      );
                      return _setLoopAttributeNodePoolLoop_4(
                        _self,
                        _w,
                        _nodePool,
                        _loop,
                      );
                    }, []),
                  );
                }, []),
              );
            }, ["w"]),
          );
        }, ["return/1"]));
      }, []),
    );
  }, ["self"]),
], [
  ["identifyEdges"],
  ["self", "size"],
  "eyA6c2VsZiA6c2l6ZSB8CgkJMS50b0RvKHNpemUpIHsgOncgfAoJCQlsZXQgbm9kZVcgPSBzZWxmLm5vZGVzW3ddLmJiOwoJCQlzZWxmLmhlYWRlclt3XSA6PSAxOwoJCQlzZWxmLnR5cGVbd10gOj0gJ0JCTm9uSGVhZGVyJzsKCQkJbm9kZVcuaXNOaWwuaWYgewoJCQkJc2VsZi50eXBlW3ddIDo9ICdCQkRlYWQnCgkJCX0gewoJCQkJc2VsZi5wcm9jZXNzRWRnZXNXKG5vZGVXLCB3KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _size) {
    /* Statements */
    return _toDo_3(
      1n,
      _size,
      sl.annotateFunction(function (_w) {
        /* Statements */
        let _nodeW = _bb_1(_at_2(_nodes_1(_self), _w));
        _putInPlace_3(_header_1(_self), _w, 1n);
        _putInPlace_3(_type_1(_self), _w, "BBNonHeader");
        return _if_3(
          _isNil_1(_nodeW),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_type_1(_self), _w, "BBDead");
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _processEdgesW_3(_self, _nodeW, _w);
          }, []),
        );
      }, ["w"]),
    );
  }, ["self", "size"]),
], [
  ["initAllNodes"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZmcuYmFzaWNCbG9ja3MuZG8geyA6YmIgfAoJCQlzZWxmLm51bWJlcltiYl0gOj0gc2VsZi51bnZpc2l0ZWQKCQl9OwoJCXNlbGYuZG9ERlNDdXJyZW50KHNlbGYuY2ZnLnN0YXJ0QmFzaWNCbG9jaywgMSkKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _do_2(
      _basicBlocks_1(_cfg_1(_self)),
      sl.annotateFunction(function (_bb) {
        /* Statements */
        return _putInPlace_3(_number_1(_self), _bb, _unvisited_1(_self));
      }, ["bb"]),
    );
    return _doDFSCurrent_3(_self, _startBasicBlock_1(_cfg_1(_self)), 1n);
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "cfg", "lsg"],
  "eyA6c2VsZiA6Y2ZnIDpsc2cgfAoJCXNlbGYuY2ZnIDo9IGNmZzsKCQlzZWxmLmxzZyA6PSBsc2c7CgkJc2VsZi5ub25CYWNrUHJlZHMgOj0gW107CgkJc2VsZi5iYWNrUHJlZHMgOj0gW107CgkJc2VsZi5udW1iZXIgOj0gTWFwKCk7CgkJc2VsZi5tYXhTaXplIDo9IDA7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _cfg, _lsg) {
    /* Statements */
    _cfgMutateInPlace_2(_self, _cfg);
    _lsgMutateInPlace_2(_self, _lsg);
    _nonBackPredsMutateInPlace_2(_self, []);
    _backPredsMutateInPlace_2(_self, []);
    _numberMutateInPlace_2(_self, _Map_0());
    _maxSizeMutateInPlace_2(_self, 0n);
    return _self;
  }, ["self", "cfg", "lsg"]),
], [
  ["isAncestorV"],
  ["self", "w", "v"],
  "eyA6c2VsZiA6dyA6diB8CgkJdyA8PSB2ICYgewoJCQl2IDw9IHNlbGYubGFzdFt3XQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _w, _v) {
    /* Statements */
    return _ampersand_2(
      _lessThanSignEqualsSign_2(_w, _v),
      sl.annotateFunction(function () {
        /* Statements */
        return _lessThanSignEqualsSign_2(_v, _at_2(_last_1(_self), _w));
      }, []),
    );
  }, ["self", "w", "v"]),
], [
  ["maxNonBackPreds"],
  ["self"],
  "eyA6c2VsZiB8CgkJMzIgKiAxMDI0Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _asterisk_2(32n, 1024n);
  }, ["self"]),
], [
  ["processEdgesW"],
  ["self", "nodeW", "w"],
  "eyA6c2VsZiA6bm9kZVcgOncgfAoJCShub2RlVy5udW1QcmVkID4gMCApLmlmVHJ1ZSB7CgkJCW5vZGVXLmluRWRnZXMuZG8geyA6bm9kZVYgfAoJCQkJbGV0IHYgPSBzZWxmLm51bWJlcltub2RlVl07CgkJCQkodiAhPSBzZWxmLnVudmlzaXRlZCkuaWZUcnVlIHsKCQkJCQlzZWxmLmlzQW5jZXN0b3JWKHcsIHYpLmlmIHsKCQkJCQkJc2VsZi5iYWNrUHJlZHNbd10uYWRkTGFzdCEodikKCQkJCQl9IHsKCQkJCQkJc2VsZi5ub25CYWNrUHJlZHNbd10uaW5jbHVkZSEodikKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _nodeW, _w) {
    /* Statements */
    return _ifTrue_2(
      _greaterThanSign_2(_numPred_1(_nodeW), 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _do_2(
          _inEdges_1(_nodeW),
          sl.annotateFunction(function (_nodeV) {
            /* Statements */
            let _v = _at_2(_number_1(_self), _nodeV);
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_v, _unvisited_1(_self)),
              sl.annotateFunction(function () {
                /* Statements */
                return _if_3(
                  _isAncestorV_3(_self, _w, _v),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _addLastInPlace_2(
                      _at_2(_backPreds_1(_self), _w),
                      _v,
                    );
                  }, []),
                  sl.annotateFunction(function () {
                    /* Statements */
                    return _includeInPlace_2(
                      _at_2(_nonBackPreds_1(_self), _w),
                      _v,
                    );
                  }, []),
                );
              }, []),
            );
          }, ["nodeV"]),
        );
      }, []),
    );
  }, ["self", "nodeW", "w"]),
], [
  ["setLoopAttributeNodePoolLoop"],
  ["self", "w", "nodePool", "loop"],
  "eyA6c2VsZiA6dyA6bm9kZVBvb2wgOmxvb3AgfAoJCXNlbGYubm9kZXNbd10ubG9vcCA6PSBsb29wOwoJCW5vZGVQb29sLmRvIHsgOm5vZGUgfAoJCQlzZWxmLmhlYWRlcltub2RlLmRmc051bWJlcl0gOj0gdzsKCQkJbm9kZS51bmlvbihzZWxmLm5vZGVzW3ddKTsKCQkJbm9kZS5sb29wLmlzTm90TmlsLmlmIHsKCQkJCW5vZGUubG9vcC5zZXRQYXJlbnQobG9vcCkKCQkJfSB7CgkJCQlsb29wLmFkZE5vZGUobm9kZS5iYikKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _w, _nodePool, _loop) {
    /* Statements */
    _loopMutateInPlace_2(_at_2(_nodes_1(_self), _w), _loop);
    return _do_2(
      _nodePool,
      sl.annotateFunction(function (_node) {
        /* Statements */
        _putInPlace_3(_header_1(_self), _dfsNumber_1(_node), _w);
        _union_2(_node, _at_2(_nodes_1(_self), _w));
        return _if_3(
          _isNotNil_1(_loop_1(_node)),
          sl.annotateFunction(function () {
            /* Statements */
            return _setParent_2(_loop_1(_node), _loop);
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _addNode_2(_loop, _bb_1(_node));
          }, []),
        );
      }, ["node"]),
    );
  }, ["self", "w", "nodePool", "loop"]),
], [
  ["stepDNodePool"],
  ["self", "w", "nodePool"],
  "eyA6c2VsZiA6dyA6bm9kZVBvb2wgfAoJCXNlbGYuYmFja1ByZWRzW3ddLmRvIHsgOnYgfAoJCQkodiAhPSB3KS5pZiB7CgkJCQlub2RlUG9vbC5hZGRMYXN0IShzZWxmLm5vZGVzW3ZdLmZpbmRTZXQpCgkJCX0gewoJCQkJc2VsZi50eXBlW3ddIDo9ICdCQlNlbGYnCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _w, _nodePool) {
    /* Statements */
    return _do_2(
      _at_2(_backPreds_1(_self), _w),
      sl.annotateFunction(function (_v) {
        /* Statements */
        return _if_3(
          _exclamationMarkEqualsSign_2(_v, _w),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(
              _nodePool,
              _findSet_1(_at_2(_nodes_1(_self), _v)),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _putInPlace_3(_type_1(_self), _w, "BBSelf");
          }, []),
        );
      }, ["v"]),
    );
  }, ["self", "w", "nodePool"]),
], [
  ["stepEProcessNonBackPredsNodePoolWorkListX"],
  ["self", "w", "nodePool", "workList", "x"],
  "eyA6c2VsZiA6dyA6bm9kZVBvb2wgOndvcmtMaXN0IDp4IHwKCQlzZWxmLm5vbkJhY2tQcmVkc1t4LmRmc051bWJlcl0uZG8geyA6aXRlciB8CgkJCWxldCB5ID0gc2VsZi5ub2Rlc1tpdGVyXTsKCQkJbGV0IHlkYXNoID0geS5maW5kU2V0OwoJCQlzZWxmLmlzQW5jZXN0b3JWKHcsIHlkYXNoLiBkZnNOdW1iZXIpLm5vdC5pZiB7CgkJCQlzZWxmLnR5cGVbd10gOj0gJ0JCSXJyZWR1Y2libGUnOwoJCQkJc2VsZi5ub25CYWNrUHJlZHNbd10uaW5jbHVkZSEoeWRhc2guZGZzTnVtYmVyKQoJCQl9IHsKCQkJCSh5ZGFzaC5kZnNOdW1iZXIgIT0gdykuaWZUcnVlIHsKCQkJCQlub2RlUG9vbC5hbnlTYXRpc2Z5IHsgOmVhY2ggfAoJCQkJCQllYWNoID09IHlkYXNoCgkJCQkJfS5pZkZhbHNlIHsKCQkJCQkJd29ya0xpc3QuYWRkTGFzdCEoeWRhc2gpOwoJCQkJCQlub2RlUG9vbC5hZGRMYXN0ISh5ZGFzaCkKCQkJCQl9CgkJCQl9CgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _w, _nodePool, _workList, _x) {
    /* Statements */
    return _do_2(
      _at_2(_nonBackPreds_1(_self), _dfsNumber_1(_x)),
      sl.annotateFunction(function (_iter) {
        /* Statements */
        let _y = _at_2(_nodes_1(_self), _iter);
        let _ydash = _findSet_1(_y);
        return _if_3(
          _not_1(_isAncestorV_3(_self, _w, _dfsNumber_1(_ydash))),
          sl.annotateFunction(function () {
            /* Statements */
            _putInPlace_3(_type_1(_self), _w, "BBIrreducible");
            return _includeInPlace_2(
              _at_2(_nonBackPreds_1(_self), _w),
              _dfsNumber_1(_ydash),
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _exclamationMarkEqualsSign_2(_dfsNumber_1(_ydash), _w),
              sl.annotateFunction(function () {
                /* Statements */
                return _ifFalse_2(
                  _anySatisfy_2(
                    _nodePool,
                    sl.annotateFunction(function (_each) {
                      /* Statements */
                      return _equalsSignEqualsSign_2(_each, _ydash);
                    }, ["each"]),
                  ),
                  sl.annotateFunction(function () {
                    /* Statements */
                    _addLastInPlace_2(_workList, _ydash);
                    return _addLastInPlace_2(_nodePool, _ydash);
                  }, []),
                );
              }, []),
            );
          }, []),
        );
      }, ["iter"]),
    );
  }, ["self", "w", "nodePool", "workList", "x"]),
], [
  ["unvisited"],
  ["self"],
  "eyA6c2VsZiB8CgkJMjE0NzQ4MzY0NwoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return 2147483647n;
  }, ["self"]),
]]);
_declareMethodList_3(["ControlFlowGraph"], "HavlakBenchmark", [[
  ["HavlakLoopFinder"],
  ["self", "lsg"],
  "eyA6c2VsZiA6bHNnIHwKCQluZXdIYXZsYWtMb29wRmluZGVyKCkuaW5pdGlhbGl6ZSEoc2VsZiwgbHNnKQoJfQ==",
  sl.annotateFunction(function (_self, _lsg) {
    /* Statements */
    return _initializeInPlace_3(_newHavlakLoopFinder_0(), _self, _lsg);
  }, ["self", "lsg"]),
]]);
_declareType_6("LoopStructureGraph", false, "HavlakBenchmark", ["@Object"], [
  "root",
  "loops",
  "loopCounter",
], null);
_declareMethodList_3(["LoopStructureGraph"], "HavlakBenchmark", [[
  ["calculateNestingLevel"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29wcy5kbyB7IDpsaXRlciB8CgkJCWxpdGVyLmlzUm9vdC5pZkZhbHNlIHsKCQkJCWxpdGVyLnBhcmVudC5pZk5pbCB7CgkJCQkJbGl0ZXIuc2V0UGFyZW50KHNlbGYucm9vdCkKCQkJCX0KCQkJfQoJCX07CgkJc2VsZi5jYWxjdWxhdGVOZXN0aW5nTGV2ZWxSZWNEZXB0aChzZWxmLnJvb3QsIDApCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _do_2(
      _loops_1(_self),
      sl.annotateFunction(function (_liter) {
        /* Statements */
        return _ifFalse_2(
          _isRoot_1(_liter),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifNil_2(
              _parent_1(_liter),
              sl.annotateFunction(function () {
                /* Statements */
                return _setParent_2(_liter, _root_1(_self));
              }, []),
            );
          }, []),
        );
      }, ["liter"]),
    );
    return _calculateNestingLevelRecDepth_3(_self, _root_1(_self), 0n);
  }, ["self"]),
], [
  ["calculateNestingLevelRecDepth"],
  ["self", "loop", "depth"],
  "eyA6c2VsZiA6bG9vcCA6ZGVwdGggfAoJCWxvb3AuZGVwdGhMZXZlbCA6PSBkZXB0aDsKCQlsb29wLmNoaWxkcmVuLmRvIHsgOmxpdGVyIHwKCQkJc2VsZi5jYWxjdWxhdGVOZXN0aW5nTGV2ZWxSZWNEZXB0aChsaXRlciwgZGVwdGggKyAxKTsKCQkJbG9vcC5zZXROZXN0aW5nTGV2ZWwobG9vcC5uZXN0aW5nTGV2ZWwubWF4KDEgKyBsaXRlci5uZXN0aW5nTGV2ZWwpKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _loop, _depth) {
    /* Statements */
    _depthLevelMutateInPlace_2(_loop, _depth);
    return _do_2(
      _children_1(_loop),
      sl.annotateFunction(function (_liter) {
        /* Statements */
        _calculateNestingLevelRecDepth_3(
          _self,
          _liter,
          _plusSign_2(_depth, 1n),
        );
        return _setNestingLevel_2(
          _loop,
          _max_2(
            _nestingLevel_1(_loop),
            _plusSign_2(1n, _nestingLevel_1(_liter)),
          ),
        );
      }, ["liter"]),
    );
  }, ["self", "loop", "depth"]),
], [
  ["createNewLoopReducible"],
  ["self", "bb", "isReducible"],
  "eyA6c2VsZiA6YmIgOmlzUmVkdWNpYmxlIHwKCQlsZXQgbG9vcCA9IFNpbXBsZUxvb3AoYmIsIGlzUmVkdWNpYmxlKTsKCQlsb29wLmNvdW50ZXIgOj0gc2VsZi5sb29wQ291bnRlcjsKCQlzZWxmLmxvb3BDb3VudGVyIDo9IHNlbGYubG9vcENvdW50ZXIgKyAxOwoJCXNlbGYubG9vcHMuYWRkTGFzdCEobG9vcCk7CgkJbG9vcAoJfQ==",
  sl.annotateFunction(function (_self, _bb, _isReducible) {
    /* Statements */
    let _loop = _SimpleLoop_2(_bb, _isReducible);
    _counterMutateInPlace_2(_loop, _loopCounter_1(_self));
    _loopCounterMutateInPlace_2(_self, _plusSign_2(_loopCounter_1(_self), 1n));
    _addLastInPlace_2(_loops_1(_self), _loop);
    return _loop;
  }, ["self", "bb", "isReducible"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5yb290IDo9IFNpbXBsZUxvb3AobmlsLCBmYWxzZSk7CgkJc2VsZi5sb29wcyA6PSBbXTsKCQlzZWxmLmxvb3BDb3VudGVyIDo9IDA7CgkJc2VsZi5yb290LnNldE5lc3RpbmdMZXZlbCgwKTsKCQlzZWxmLnJvb3QuY291bnRlciA6PSBzZWxmLmxvb3BDb3VudGVyOwoJCXNlbGYubG9vcENvdW50ZXIgOj0gc2VsZi5sb29wQ291bnRlciArIDE7CgkJc2VsZi5sb29wcy5hZGRMYXN0IShzZWxmLnJvb3QpOwoJCXNlbGYKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _rootMutateInPlace_2(_self, _SimpleLoop_2(null, false));
    _loopsMutateInPlace_2(_self, []);
    _loopCounterMutateInPlace_2(_self, 0n);
    _setNestingLevel_2(_root_1(_self), 0n);
    _counterMutateInPlace_2(_root_1(_self), _loopCounter_1(_self));
    _loopCounterMutateInPlace_2(_self, _plusSign_2(_loopCounter_1(_self), 1n));
    _addLastInPlace_2(_loops_1(_self), _root_1(_self));
    return _self;
  }, ["self"]),
], [
  ["numLoops"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5sb29wcy5zaXplCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _size_1(_loops_1(_self));
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "HavlakBenchmark", [[
  ["LoopStructureGraph"],
  [],
  "ewoJCW5ld0xvb3BTdHJ1Y3R1cmVHcmFwaCgpLmluaXRpYWxpemUhCgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newLoopStructureGraph_0());
  }, []),
]]);
_declareType_6("LoopTesterApp", false, "HavlakBenchmark", ["@Object"], [
  "cfg",
  "lsg",
], null);
_declareMethodList_3(["LoopTesterApp"], "HavlakBenchmark", [[
  ["addDummyLoops"],
  ["self", "numDummyLoops"],
  "eyA6c2VsZiA6bnVtRHVtbXlMb29wcyB8CgkJbnVtRHVtbXlMb29wcy50aW1lc1JlcGVhdCB7CgkJCXNlbGYuZmluZExvb3BzKHNlbGYubHNnKQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _numDummyLoops) {
    /* Statements */
    return _timesRepeat_2(
      _numDummyLoops,
      sl.annotateFunction(function () {
        /* Statements */
        return _findLoops_2(_self, _lsg_1(_self));
      }, []),
    );
  }, ["self", "numDummyLoops"]),
], [
  ["buildBaseLoop"],
  ["self", "from"],
  "eyA6c2VsZiA6ZnJvbSB8CgkJbGV0IGhlYWRlciA9IHNlbGYuYnVpbGRTdHJhaWdodE4oZnJvbSwgMSk7CgkJbGV0IGRpYW1vbmQxID0gc2VsZi5idWlsZERpYW1vbmQoaGVhZGVyKTsKCQlsZXQgZDExID0gc2VsZi5idWlsZFN0cmFpZ2h0TihkaWFtb25kMSwgMSk7CgkJbGV0IGRpYW1vbmQyID0gc2VsZi5idWlsZERpYW1vbmQoZDExKTsKCQlsZXQgZm9vdGVyID0gc2VsZi5idWlsZFN0cmFpZ2h0TihkaWFtb25kMiwxKTsKCQlzZWxmLmJ1aWxkQ29ubmVjdEVuZChkaWFtb25kMiwgZDExKTsKCQlzZWxmLmJ1aWxkQ29ubmVjdEVuZChkaWFtb25kMSwgaGVhZGVyKTsKCQlzZWxmLmJ1aWxkQ29ubmVjdEVuZChmb290ZXIsIGZyb20pOwoJCWZvb3RlciA6PSBzZWxmLmJ1aWxkU3RyYWlnaHROKGZvb3RlciwgMSk7CgkJZm9vdGVyCgl9",
  sl.annotateFunction(function (_self, _from) {
    /* Statements */
    let _header = _buildStraightN_3(_self, _from, 1n);
    let _diamond1 = _buildDiamond_2(_self, _header);
    let _d11 = _buildStraightN_3(_self, _diamond1, 1n);
    let _diamond2 = _buildDiamond_2(_self, _d11);
    let _footer = _buildStraightN_3(_self, _diamond2, 1n);
    _buildConnectEnd_3(_self, _diamond2, _d11);
    _buildConnectEnd_3(_self, _diamond1, _header);
    _buildConnectEnd_3(_self, _footer, _from);
    _footer = _buildStraightN_3(_self, _footer, 1n);
    return _footer;
  }, ["self", "from"]),
], [
  ["buildConnectEnd"],
  ["self", "start", "end"],
  "eyA6c2VsZiA6c3RhcnQgOmVuZCB8CgkJQmFzaWNCbG9ja0VkZ2Uoc2VsZi5jZmcsIHN0YXJ0LCBlbmQpCgl9",
  sl.annotateFunction(function (_self, _start, _end) {
    /* Statements */
    return _BasicBlockEdge_3(_cfg_1(_self), _start, _end);
  }, ["self", "start", "end"]),
], [
  ["buildDiamond"],
  ["self", "start"],
  "eyA6c2VsZiA6c3RhcnQgfAoJCWxldCBiYjAgPSBzdGFydDsKCQlCYXNpY0Jsb2NrRWRnZShzZWxmLmNmZywgYmIwLCBiYjAgKyAxKTsKCQlCYXNpY0Jsb2NrRWRnZShzZWxmLmNmZywgYmIwLCBiYjAgKyAyKTsKCQlCYXNpY0Jsb2NrRWRnZShzZWxmLmNmZywgYmIwICsgMSwgYmIwICsgMyk7CgkJQmFzaWNCbG9ja0VkZ2Uoc2VsZi5jZmcsIGJiMCArIDIsIGJiMCArIDMpOwoJCWJiMCArIDMKCX0=",
  sl.annotateFunction(function (_self, _start) {
    /* Statements */
    let _bb0 = _start;
    _BasicBlockEdge_3(_cfg_1(_self), _bb0, _plusSign_2(_bb0, 1n));
    _BasicBlockEdge_3(_cfg_1(_self), _bb0, _plusSign_2(_bb0, 2n));
    _BasicBlockEdge_3(
      _cfg_1(_self),
      _plusSign_2(_bb0, 1n),
      _plusSign_2(_bb0, 3n),
    );
    _BasicBlockEdge_3(
      _cfg_1(_self),
      _plusSign_2(_bb0, 2n),
      _plusSign_2(_bb0, 3n),
    );
    return _plusSign_2(_bb0, 3n);
  }, ["self", "start"]),
], [
  ["buildStraightN"],
  ["self", "start", "n"],
  "eyA6c2VsZiA6c3RhcnQgOm4gfAoJCTAudG9EbyhuIC0gMSkgeyA6aSB8CgkJCXNlbGYuYnVpbGRDb25uZWN0RW5kKHN0YXJ0ICsgaSwgc3RhcnQgKyBpICsgMSkKCQl9OwoJCXN0YXJ0ICsgbgoJfQ==",
  sl.annotateFunction(function (_self, _start, _n) {
    /* Statements */
    _toDo_3(
      0n,
      _hyphenMinus_2(_n, 1n),
      sl.annotateFunction(function (_i) {
        /* Statements */
        return _buildConnectEnd_3(
          _self,
          _plusSign_2(_start, _i),
          _plusSign_2(_plusSign_2(_start, _i), 1n),
        );
      }, ["i"]),
    );
    return _plusSign_2(_start, _n);
  }, ["self", "start", "n"]),
], [
  ["constructCFGPP"],
  ["self", "parLoops", "pparLoops", "ppparLoops"],
  "eyA6c2VsZiA6cGFyTG9vcHMgOnBwYXJMb29wcyA6cHBwYXJMb29wcyB8CgkJbGV0IG4gPSAzOwoJCXBhckxvb3BzLnRpbWVzUmVwZWF0IHsKCQkJc2VsZi5jZmcuY3JlYXRlTm9kZShuICsgMSk7CgkJCXNlbGYuYnVpbGRDb25uZWN0RW5kKDIsIG4gKyAxKTsKCQkJbiA6PSBuICsgMTsKCQkJcHBhckxvb3BzLnRpbWVzUmVwZWF0IHsKCQkJCWxldCB0b3AgPSBuOwoJCQkJbGV0IGJvdHRvbSA9IG5pbDsKCQkJCW4gOj0gc2VsZi5idWlsZFN0cmFpZ2h0TihuLCAxKTsKCQkJCXBwcGFyTG9vcHMudGltZXNSZXBlYXQgewoJCQkJCW4gOj0gc2VsZi5idWlsZEJhc2VMb29wKG4pCgkJCQl9OwoJCQkJYm90dG9tIDo9IHNlbGYuYnVpbGRTdHJhaWdodE4obiwgMSk7CgkJCQlzZWxmLmJ1aWxkQ29ubmVjdEVuZChuLCB0b3ApOwoJCQkJbiA6PSBib3R0b20KCQkJfTsKCQkJc2VsZi5idWlsZENvbm5lY3RFbmQobiwgMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self, _parLoops, _pparLoops, _ppparLoops) {
    /* Statements */
    let _n = 3n;
    return _timesRepeat_2(
      _parLoops,
      sl.annotateFunction(function () {
        /* Statements */
        _createNode_2(_cfg_1(_self), _plusSign_2(_n, 1n));
        _buildConnectEnd_3(_self, 2n, _plusSign_2(_n, 1n));
        _n = _plusSign_2(_n, 1n);
        _timesRepeat_2(
          _pparLoops,
          sl.annotateFunction(function () {
            /* Statements */
            let _top = _n;
            let _bottom = null;
            _n = _buildStraightN_3(_self, _n, 1n);
            _timesRepeat_2(
              _ppparLoops,
              sl.annotateFunction(function () {
                /* Statements */
                return _n = _buildBaseLoop_2(_self, _n);
              }, []),
            );
            _bottom = _buildStraightN_3(_self, _n, 1n);
            _buildConnectEnd_3(_self, _n, _top);
            return _n = _bottom;
          }, []),
        );
        return _buildConnectEnd_3(_self, _n, 1n);
      }, []),
    );
  }, ["self", "parLoops", "pparLoops", "ppparLoops"]),
], [
  ["constructSimpleCFG"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZmcuY3JlYXRlTm9kZSgxKTsKCQlzZWxmLmJ1aWxkQmFzZUxvb3AoMSk7CgkJc2VsZi5jZmcuY3JlYXRlTm9kZSgyKTsKCQlCYXNpY0Jsb2NrRWRnZShzZWxmLmNmZywgMSwgMykKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _createNode_2(_cfg_1(_self), 1n);
    _buildBaseLoop_2(_self, 1n);
    _createNode_2(_cfg_1(_self), 2n);
    return _BasicBlockEdge_3(_cfg_1(_self), 1n, 3n);
  }, ["self"]),
], [
  ["findLoops"],
  ["self", "loopStructure"],
  "eyA6c2VsZiA6bG9vcFN0cnVjdHVyZSB8CgkJbGV0IGZpbmRlciA9IEhhdmxha0xvb3BGaW5kZXIoc2VsZi5jZmcsIGxvb3BTdHJ1Y3R1cmUpOwoJCWZpbmRlci5maW5kTG9vcHMKCX0=",
  sl.annotateFunction(function (_self, _loopStructure) {
    /* Statements */
    let _finder = _HavlakLoopFinder_2(_cfg_1(_self), _loopStructure);
    return _findLoops_1(_finder);
  }, ["self", "loopStructure"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jZmcgOj0gQ29udHJvbEZsb3dHcmFwaCgpOwoJCXNlbGYubHNnIDo9IExvb3BTdHJ1Y3R1cmVHcmFwaCgpOwoJCXNlbGYuY2ZnLmNyZWF0ZU5vZGUoMSk7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _cfgMutateInPlace_2(_self, _ControlFlowGraph_0());
    _lsgMutateInPlace_2(_self, _LoopStructureGraph_0());
    _createNode_2(_cfg_1(_self), 1n);
    return _self;
  }, ["self"]),
], [
  ["mainLoopPPP"],
  [
    "self",
    "numDummyLoops",
    "findLoopIterations",
    "parLoop",
    "pparLoops",
    "ppparLoops",
  ],
  "eyA6c2VsZiA6bnVtRHVtbXlMb29wcyA6ZmluZExvb3BJdGVyYXRpb25zIDpwYXJMb29wIDpwcGFyTG9vcHMgOnBwcGFyTG9vcHMgfAoJCXNlbGYuY29uc3RydWN0U2ltcGxlQ0ZHOwoJCXNlbGYuYWRkRHVtbXlMb29wcyhudW1EdW1teUxvb3BzKTsKCQlzZWxmLmNvbnN0cnVjdENGR1BQKHBhckxvb3AsIHBwYXJMb29wcywgcHBwYXJMb29wcyk7CgkJc2VsZi5maW5kTG9vcHMoc2VsZi5sc2cpOwoJCWZpbmRMb29wSXRlcmF0aW9ucy50aW1lc1JlcGVhdCB7CgkJCXNlbGYuZmluZExvb3BzKExvb3BTdHJ1Y3R1cmVHcmFwaCgpKQoJCX07CgkJc2VsZi5sc2cuY2FsY3VsYXRlTmVzdGluZ0xldmVsOwoJCVtzZWxmLmxzZy5udW1Mb29wcywgc2VsZi5jZmcubnVtTm9kZXNdCgl9",
  sl.annotateFunction(
    function (
      _self,
      _numDummyLoops,
      _findLoopIterations,
      _parLoop,
      _pparLoops,
      _ppparLoops,
    ) {
      /* Statements */
      _constructSimpleCFG_1(_self);
      _addDummyLoops_2(_self, _numDummyLoops);
      _constructCFGPP_4(_self, _parLoop, _pparLoops, _ppparLoops);
      _findLoops_2(_self, _lsg_1(_self));
      _timesRepeat_2(
        _findLoopIterations,
        sl.annotateFunction(function () {
          /* Statements */
          return _findLoops_2(_self, _LoopStructureGraph_0());
        }, []),
      );
      _calculateNestingLevel_1(_lsg_1(_self));
      return [_numLoops_1(_lsg_1(_self)), _numNodes_1(_cfg_1(_self))];
    },
    [
      "self",
      "numDummyLoops",
      "findLoopIterations",
      "parLoop",
      "pparLoops",
      "ppparLoops",
    ],
  ),
]]);
_declareMethodList_3(["Void"], "HavlakBenchmark", [[
  ["LoopTesterApp"],
  [],
  "ewoJCW5ld0xvb3BUZXN0ZXJBcHAoKS5pbml0aWFsaXplIQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newLoopTesterApp_0());
  }, []),
]]);
_declareType_6("SimpleLoop", false, "HavlakBenchmark", ["@Object"], [
  "counter",
  "depthLevel",
  "parent",
  "isRoot",
  "nestingLevel",
  "header",
  "isReducible",
  "basicBlocks",
  "children",
], null);
_declareMethodList_3(["SimpleLoop"], "HavlakBenchmark", [[
  ["addChildLoop"],
  ["self", "loop"],
  "eyA6c2VsZiA6bG9vcCB8CgkJc2VsZi5jaGlsZHJlbi51bmNoZWNrZWRJbmNsdWRlIShsb29wKQoJfQ==",
  sl.annotateFunction(function (_self, _loop) {
    /* Statements */
    return _uncheckedIncludeInPlace_2(_children_1(_self), _loop);
  }, ["self", "loop"]),
], [
  ["addNode"],
  ["self", "bb"],
  "eyA6c2VsZiA6YmIgfAoJCXNlbGYuYmFzaWNCbG9ja3MudW5jaGVja2VkSW5jbHVkZSEoYmIpCgl9",
  sl.annotateFunction(function (_self, _bb) {
    /* Statements */
    return _uncheckedIncludeInPlace_2(_basicBlocks_1(_self), _bb);
  }, ["self", "bb"]),
], [
  ["initializeInPlace"],
  ["self", "aBB", "aBool"],
  "eyA6c2VsZiA6YUJCIDphQm9vbCB8CgkJc2VsZi5jb3VudGVyIDo9IDA7CgkJc2VsZi5kZXB0aExldmVsIDo9IDA7CgkJc2VsZi5pc1Jvb3QgOj0gZmFsc2U7CgkJc2VsZi5uZXN0aW5nTGV2ZWwgOj0gMDsKCQlzZWxmLmhlYWRlciA6PSBhQkI7CgkJc2VsZi5pc1JlZHVjaWJsZSA6PSBhQm9vbDsKCQlzZWxmLmJhc2ljQmxvY2tzIDo9IElkZW50aXR5U2V0KCk7CgkJc2VsZi5jaGlsZHJlbiA6PSBJZGVudGl0eVNldCgpOwoJCWFCQi5pZk5vdE5pbCB7CgkJCXNlbGYuYmFzaWNCbG9ja3MudW5jaGVja2VkSW5jbHVkZSEoYUJCKQoJCX07CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _aBB, _aBool) {
    /* Statements */
    _counterMutateInPlace_2(_self, 0n);
    _depthLevelMutateInPlace_2(_self, 0n);
    _isRootMutateInPlace_2(_self, false);
    _nestingLevelMutateInPlace_2(_self, 0n);
    _headerMutateInPlace_2(_self, _aBB);
    _isReducibleMutateInPlace_2(_self, _aBool);
    _basicBlocksMutateInPlace_2(_self, _IdentitySet_0());
    _childrenMutateInPlace_2(_self, _IdentitySet_0());
    _ifNotNil_2(
      _aBB,
      sl.annotateFunction(function () {
        /* Statements */
        return _uncheckedIncludeInPlace_2(_basicBlocks_1(_self), _aBB);
      }, []),
    );
    return _self;
  }, ["self", "aBB", "aBool"]),
], [
  ["setNestingLevel"],
  ["self", "level"],
  "eyA6c2VsZiA6bGV2ZWwgfAoJCXNlbGYubmVzdGluZ0xldmVsIDo9IGxldmVsOwoJCShsZXZlbCA9IDApLmlmVHJ1ZSB7CgkJCXNlbGYuaXNSb290IDo9IHRydWUKCQl9Cgl9",
  sl.annotateFunction(function (_self, _level) {
    /* Statements */
    _nestingLevelMutateInPlace_2(_self, _level);
    return _ifTrue_2(
      _equalsSign_2(_level, 0n),
      sl.annotateFunction(function () {
        /* Statements */
        return _isRootMutateInPlace_2(_self, true);
      }, []),
    );
  }, ["self", "level"]),
], [
  ["setParent"],
  ["self", "value"],
  "eyA6c2VsZiA6dmFsdWUgfAoJCXNlbGYucGFyZW50IDo9IHZhbHVlOwoJCXNlbGYucGFyZW50LmFkZENoaWxkTG9vcChzZWxmKQoJfQ==",
  sl.annotateFunction(function (_self, _value) {
    /* Statements */
    _parentMutateInPlace_2(_self, _value);
    return _addChildLoop_2(_parent_1(_self), _self);
  }, ["self", "value"]),
]]);
_declareMethodList_3(["Nil", "BasicBlock"], "HavlakBenchmark", [[
  ["SimpleLoop"],
  ["self", "isReducible"],
  "eyA6c2VsZiA6aXNSZWR1Y2libGUgfAoJCW5ld1NpbXBsZUxvb3AoKS5pbml0aWFsaXplIShzZWxmLCBpc1JlZHVjaWJsZSkKCX0=",
  sl.annotateFunction(function (_self, _isReducible) {
    /* Statements */
    return _initializeInPlace_3(_newSimpleLoop_0(), _self, _isReducible);
  }, ["self", "isReducible"]),
]]);
_declareType_6("UnionFindNode", false, "HavlakBenchmark", ["@Object"], [
  "parent",
  "bb",
  "dfsNumber",
  "loop",
], null);
_declareMethodList_3(["UnionFindNode"], "HavlakBenchmark", [[
  ["findSet"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IG5vZGVMaXN0ID0gW107CgkJbGV0IG5vZGUgPSBzZWxmOwoJCXsKCQkJbm9kZSAhPT0gbm9kZS5wYXJlbnQKCQl9LndoaWxlVHJ1ZSB7CgkJCShub2RlLnBhcmVudCAhPT0gbm9kZS5wYXJlbnQucGFyZW50KS5pZlRydWUgewoJCQkJbm9kZUxpc3QuYWRkTGFzdCEobm9kZSkKCQkJfTsKCQkJbm9kZSA6PSBub2RlLnBhcmVudAoJCX07CgkJbm9kZUxpc3QuZG8geyA6aXRlciB8CgkJCWl0ZXIudW5pb24oc2VsZi5wYXJlbnQpCgkJfTsKCQlub2RlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _nodeList = [];
    let _node = _self;
    _whileTrue_2(
      sl.annotateFunction(function () {
        /* Statements */
        return _exclamationMarkEqualsSignEqualsSign_2(_node, _parent_1(_node));
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        _ifTrue_2(
          _exclamationMarkEqualsSignEqualsSign_2(
            _parent_1(_node),
            _parent_1(_parent_1(_node)),
          ),
          sl.annotateFunction(function () {
            /* Statements */
            return _addLastInPlace_2(_nodeList, _node);
          }, []),
        );
        return _node = _parent_1(_node);
      }, []),
    );
    _do_2(
      _nodeList,
      sl.annotateFunction(function (_iter) {
        /* Statements */
        return _union_2(_iter, _parent_1(_self));
      }, ["iter"]),
    );
    return _node;
  }, ["self"]),
], [
  ["initNodeDfs"],
  ["self", "bb", "dfsNumber"],
  "eyA6c2VsZiA6YmIgOmRmc051bWJlciB8CgkJc2VsZi5wYXJlbnQgOj0gc2VsZjsKCQlzZWxmLmJiIDo9IGJiOwoJCXNlbGYuZGZzTnVtYmVyIDo9IGRmc051bWJlcgoJfQ==",
  sl.annotateFunction(function (_self, _bb, _dfsNumber) {
    /* Statements */
    _parentMutateInPlace_2(_self, _self);
    _bbMutateInPlace_2(_self, _bb);
    return _dfsNumberMutateInPlace_2(_self, _dfsNumber);
  }, ["self", "bb", "dfsNumber"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kZnNOdW1iZXIgOj0gMDsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _dfsNumberMutateInPlace_2(_self, 0n);
    return _self;
  }, ["self"]),
], [
  ["union"],
  ["self", "basicBlock"],
  "eyA6c2VsZiA6YmFzaWNCbG9jayB8CgkJc2VsZi5wYXJlbnQgOj0gYmFzaWNCbG9jawoJfQ==",
  sl.annotateFunction(function (_self, _basicBlock) {
    /* Statements */
    return _parentMutateInPlace_2(_self, _basicBlock);
  }, ["self", "basicBlock"]),
]]);
_declareMethodList_3(["Void"], "HavlakBenchmark", [[
  ["UnionFindNode"],
  [],
  "ewoJCW5ld1VuaW9uRmluZE5vZGUoKS5pbml0aWFsaXplIQoJfQ==",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newUnionFindNode_0());
  }, []),
]]);
_declareMethodList_3(["Void"], "HavlakBenchmark", [[
  ["HavlakBenchmark"],
  [],
  "ewoJCUJlbmNobWFyaygKCQkJJ0hhdmxhaycsCgkJCU1hcCgKCQkJCVsKCQkJCQkxIC0+IFsxNjA1LCA1MjEzXSwKCQkJCQkxNSAtPiBbMTY0NywgNTIxM10sCgkJCQkJMTUwIC0+IFsyMDUyLCA1MjEzXSwKCQkJCQkxNTAwIC0+IFs2MTAyLCA1MjEzXSwKCQkJCQkxNTAwMCAtPiBbNDY2MDIsIDUyMTNdCgkJCQldCgkJCSkKCQkpIHsgOml0ZXJhdGlvbnMgfAoJCQlMb29wVGVzdGVyQXBwKCkubWFpbkxvb3BQUFAoaXRlcmF0aW9ucywgNTAsIDEwLCAxMCwgNSkKCQl9Cgl9",
  sl.annotateFunction(function () {
    /* Statements */
    return _Benchmark_3(
      "Havlak",
      _Map_1([
        _hyphenMinusGreaterThanSign_2(1n, [1605n, 5213n]),
        _hyphenMinusGreaterThanSign_2(15n, [1647n, 5213n]),
        _hyphenMinusGreaterThanSign_2(150n, [2052n, 5213n]),
        _hyphenMinusGreaterThanSign_2(1500n, [6102n, 5213n]),
        _hyphenMinusGreaterThanSign_2(15000n, [46602n, 5213n]),
      ]),
      sl.annotateFunction(function (_iterations) {
        /* Statements */
        return _mainLoopPPP_6(
          _LoopTesterApp_0(),
          _iterations,
          50n,
          10n,
          10n,
          5n,
        );
      }, ["iterations"]),
    );
  }, []),
]]);
