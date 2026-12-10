/*  Requires: DocumentationTest SmallKansas  */

_declareType_6("SmallProgram", false, "SmallProgram", [
  "@Object",
  "@UserEventTarget",
  "@View",
  "@SmallKansan",
], [
  "smallKansas",
  "outerElement",
  "description",
  "program",
  "expectedAnswer",
  "answer",
  "historyCursor",
  "eventListeners",
], null);
_declareMethodList_3(["SmallProgram"], "SmallProgram", [[
  ["addToAnswer"],
  ["self", "programText", "result"],
  "eyA6c2VsZiA6cHJvZ3JhbVRleHQgOnJlc3VsdCB8CgkJbGV0IGFuc3dlclRleHQgPSAncHJlJy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2Fuc3dlclRleHQnLAoJCQkJdGl0bGU6IHByb2dyYW1UZXh0CgkJCSkKCQkpOwoJCWFuc3dlclRleHQudGV4dENvbnRlbnQgOj0gcmVzdWx0LnByaW50U3RyaW5nOwoJCXNlbGYuYW5zd2VyLmFwcGVuZENoaWxkKGFuc3dlclRleHQpOwoJCXJlc3VsdC5pc1Byb21pc2UuaWZUcnVlIHsKCQkJcmVzdWx0LnRoZW4geyA6bmV4dFJlc3VsdCB8CgkJCQlzZWxmLmFkZFRvQW5zd2VyKCcuLi4nLCBuZXh0UmVzdWx0KQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _programText, _result) {
    /* Statements */
    let _answerText = _createElement_2(
      "pre",
      _Record_1([["class", "answerText"], ["title", _programText]]),
    );
    _textContentMutateInPlace_2(_answerText, _printString_1(_result));
    _appendChild_2(_answer_1(_self), _answerText);
    return _ifTrue_2(
      _isPromise_1(_result),
      sl.annotateFunction(function () {
        /* Statements */
        return _then_2(
          _result,
          sl.annotateFunction(function (_nextResult) {
            /* Statements */
            return _addToAnswer_3(_self, "...", _nextResult);
          }, ["nextResult"]),
        );
      }, []),
    );
  }, ["self", "programText", "result"]),
], [
  ["adjustRows"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtLnJvd3MgOj0gc2VsZi5wcm9ncmFtLnZhbHVlLmxpbmVDb3VudAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _rowsMutateInPlace_2(
      _program_1(_self),
      _lineCount_1(_value_1(_program_1(_self))),
    );
  }, ["self"]),
], [
  ["clearAnswer"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5hbnN3ZXIucmVtb3ZlQWxsQ2hpbGRyZW4hCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _removeAllChildrenInPlace_1(_answer_1(_self));
  }, ["self"]),
], [
  ["clearProgram"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtLnZhbHVlIDo9ICcnCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _valueMutateInPlace_2(_program_1(_self), "");
  }, ["self"]),
], [
  ["currentText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtLnZhbHVlCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _value_1(_program_1(_self));
  }, ["self"]),
], [
  ["focus"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5wcm9ncmFtLmZvY3VzCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _focus_1(_program_1(_self));
  }, ["self"]),
], [
  ["initializeInPlace"],
  ["self", "smallKansas", "description", "program", "expectedAnswer"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmRlc2NyaXB0aW9uIDpwcm9ncmFtIDpleHBlY3RlZEFuc3dlciB8CgkJc2VsZi5zbWFsbEthbnNhcyA6PSBzbWFsbEthbnNhczsKCQlzZWxmLm91dGVyRWxlbWVudCA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ3NtYWxsUHJvZ3JhbScKCQkJKQoJCSk7CgkJc2VsZi5kZXNjcmlwdGlvbiA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ2Rlc2NyaXB0aW9uJwoJCQkpCgkJKTsKCQlleHBlY3RlZEFuc3dlci5pc0VtcHR5LmlmRmFsc2UgewoJCQlzZWxmLmRlc2NyaXB0aW9uLmlubmVySHRtbCA6PSBkZXNjcmlwdGlvbi5tYXJrZG93blRvSHRtbAoJCX07CgkJc2VsZi5wcm9ncmFtIDo9ICd0ZXh0YXJlYScuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdwcm9ncmFtJywKCQkJCXNwZWxsY2hlY2s6ICdmYWxzZScKCQkJKQoJCSk7CgkJcHJvZ3JhbS5pc0VtcHR5LmlmRmFsc2UgewoJCQlzZWxmLnNldFByb2dyYW1UZXh0KHByb2dyYW0pCgkJfTsKCQlzZWxmLmV4cGVjdGVkQW5zd2VyIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnZXhwZWN0ZWRBbnN3ZXInCgkJCSkKCQkpOwoJCWV4cGVjdGVkQW5zd2VyLmlzRW1wdHkuaWZGYWxzZSB7CgkJCXNlbGYuZXhwZWN0ZWRBbnN3ZXIudGV4dENvbnRlbnQgOj0gZXhwZWN0ZWRBbnN3ZXIKCQl9OwoJCXNlbGYuYW5zd2VyIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnYW5zd2VyJwoJCQkpCgkJKTsKCQlzZWxmLmFuc3dlci5hcHBlbmRDaGlsZChzZWxmLmV4cGVjdGVkQW5zd2VyKTsKCQlzZWxmLmhpc3RvcnlDdXJzb3IgOj0gbmlsOwoJCXNlbGYucHJvZ3JhbS5hZGRFdmVudExpc3RlbmVyKCdjb250ZXh0bWVudScpIHsgOmV2ZW50IHwKCQkJZXZlbnQucHJldmVudERlZmF1bHQ7CgkJCXNlbGYucHJvZ3JhbU1lbnUoZXZlbnQpCgkJfTsKCQlzZWxmLnByb2dyYW0uYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicpIHsgOmV2ZW50IHwKCQkJZXZlbnQuY3RybEtleS5pZlRydWUgewoJCQkJbGV0IHdoZXJlID0gc3lzdGVtLndpbmRvdy5jYXJldEJvdW5kaW5nQm94OwoJCQkJbGV0IGJpbmRpbmdzID0gc2VsZi5tZW51SXRlbXMuY29sbGVjdCB7IDplYWNoIHwKCQkJCQllYWNoLmtleUJpbmRpbmcoZXZlbnQsIHdoZXJlKQoJCQkJfTsKCQkJCXNlbGYuc21hbGxLYW5zYXMud2hlcmUgOj0gd2hlcmU7CgkJCQlldmVudC5rZXkuY2FzZU9mKAoJCQkJCWJpbmRpbmdzLAoJCQkJCXsgOmtleSB8IG5pbCB9CgkJCQkpCgkJCX07CgkJCWV2ZW50LnNoaWZ0S2V5LmlmVHJ1ZSB7CgkJCQlsZXQgd2hlcmUgPSBzeXN0ZW0ud2luZG93LmNhcmV0Qm91bmRpbmdCb3g7CgkJCQlldmVudC5rZXkuY2FzZU9mKFsKCQkJCQknRW50ZXInIC0+IHsKCQkJCQkJbGV0IHJlc3VsdCA9IHNlbGYuc21hbGxLYW5zYXMuZXZhbHVhdGUoc2VsZi5wcm9ncmFtLnZhbHVlLCB3aGVyZSk7CgkJCQkJCWV2ZW50LnByZXZlbnREZWZhdWx0OwoJCQkJCQlzZWxmLmFkZFRvQW5zd2VyKHNlbGYucHJvZ3JhbS52YWx1ZSwgcmVzdWx0KTsKCQkJCQkJc2VsZi5vbkV2YWx1YXRlOwoJCQkJCQlzZWxmLmhpc3RvcnlDdXJzb3IgOj0gbmlsCgkJCQkJfSwKCQkJCQknQXJyb3dVcCcgLT4gewoJCQkJCQlldmVudC5wcmV2ZW50RGVmYXVsdDsKCQkJCQkJc2VsZi5yZWFkSGlzdG9yeSgtMSkKCQkJCQl9LAoJCQkJCSdBcnJvd0Rvd24nIC0+IHsKCQkJCQkJZXZlbnQucHJldmVudERlZmF1bHQ7CgkJCQkJCXNlbGYucmVhZEhpc3RvcnkoMSkKCQkJCQl9CgkJCQldKSB7IDp1bnVzZWQgfAoJCQkJCW5pbAoJCQkJfQoJCQl9CgkJfTsKCQlzZWxmLnByb2dyYW0uYWRkRXZlbnRMaXN0ZW5lcigna2V5dXAnKSB7IDp1bnVzZWRFdmVudCB8CgkJCXNlbGYuYWRqdXN0Um93cwoJCX07CgkJc2VsZi5vdXRlckVsZW1lbnQuYXBwZW5kQ2hpbGQoc2VsZi5kZXNjcmlwdGlvbik7CgkJc2VsZi5vdXRlckVsZW1lbnQuYXBwZW5kQ2hpbGQoc2VsZi5wcm9ncmFtKTsKCQlzZWxmLm91dGVyRWxlbWVudC5hcHBlbmRDaGlsZChzZWxmLmFuc3dlcik7CgkJc2VsZi5ldmVudExpc3RlbmVycyA6PSBSZWNvcmQoKTsKCQlzZWxmLmZvY3VzOwoJCXNlbGYKCX0=",
  sl.annotateFunction(
    function (_self, _smallKansas, _description, _program, _expectedAnswer) {
      /* Statements */
      _smallKansasMutateInPlace_2(_self, _smallKansas);
      _outerElementMutateInPlace_2(
        _self,
        _createElement_2("div", _Record_1([["class", "smallProgram"]])),
      );
      _descriptionMutateInPlace_2(
        _self,
        _createElement_2("div", _Record_1([["class", "description"]])),
      );
      _ifFalse_2(
        _isEmpty_1(_expectedAnswer),
        sl.annotateFunction(function () {
          /* Statements */
          return _innerHtmlMutateInPlace_2(
            _description_1(_self),
            _markdownToHtml_1(_description),
          );
        }, []),
      );
      _programMutateInPlace_2(
        _self,
        _createElement_2(
          "textarea",
          _Record_1([["class", "program"], ["spellcheck", "false"]]),
        ),
      );
      _ifFalse_2(
        _isEmpty_1(_program),
        sl.annotateFunction(function () {
          /* Statements */
          return _setProgramText_2(_self, _program);
        }, []),
      );
      _expectedAnswerMutateInPlace_2(
        _self,
        _createElement_2("div", _Record_1([["class", "expectedAnswer"]])),
      );
      _ifFalse_2(
        _isEmpty_1(_expectedAnswer),
        sl.annotateFunction(function () {
          /* Statements */
          return _textContentMutateInPlace_2(
            _expectedAnswer_1(_self),
            _expectedAnswer,
          );
        }, []),
      );
      _answerMutateInPlace_2(
        _self,
        _createElement_2("div", _Record_1([["class", "answer"]])),
      );
      _appendChild_2(_answer_1(_self), _expectedAnswer_1(_self));
      _historyCursorMutateInPlace_2(_self, null);
      _addEventListener_3(
        _program_1(_self),
        "contextmenu",
        sl.annotateFunction(function (_event) {
          /* Statements */
          _preventDefault_1(_event);
          return _programMenu_2(_self, _event);
        }, ["event"]),
      );
      _addEventListener_3(
        _program_1(_self),
        "keydown",
        sl.annotateFunction(function (_event) {
          /* Statements */
          _ifTrue_2(
            _ctrlKey_1(_event),
            sl.annotateFunction(function () {
              /* Statements */
              let _where = _caretBoundingBox_1(_window_1(_system));
              let _bindings = _collect_2(
                _menuItems_1(_self),
                sl.annotateFunction(function (_each) {
                  /* Statements */
                  return _keyBinding_3(_each, _event, _where);
                }, ["each"]),
              );
              _whereMutateInPlace_2(_smallKansas_1(_self), _where);
              return _caseOf_3(
                _key_1(_event),
                _bindings,
                sl.annotateFunction(function (_key) {
                  /* Statements */
                  return null;
                }, ["key"]),
              );
            }, []),
          );
          return _ifTrue_2(
            _shiftKey_1(_event),
            sl.annotateFunction(function () {
              /* Statements */
              let _where = _caretBoundingBox_1(_window_1(_system));
              return _caseOf_3(
                _key_1(_event),
                [
                  _hyphenMinusGreaterThanSign_2(
                    "Enter",
                    sl.annotateFunction(function () {
                      /* Statements */
                      let _result = _evaluate_3(
                        _smallKansas_1(_self),
                        _value_1(_program_1(_self)),
                        _where,
                      );
                      _preventDefault_1(_event);
                      _addToAnswer_3(
                        _self,
                        _value_1(_program_1(_self)),
                        _result,
                      );
                      _onEvaluate_1(_self);
                      return _historyCursorMutateInPlace_2(_self, null);
                    }, []),
                  ),
                  _hyphenMinusGreaterThanSign_2(
                    "ArrowUp",
                    sl.annotateFunction(function () {
                      /* Statements */
                      _preventDefault_1(_event);
                      return _readHistory_2(_self, -1n);
                    }, []),
                  ),
                  _hyphenMinusGreaterThanSign_2(
                    "ArrowDown",
                    sl.annotateFunction(function () {
                      /* Statements */
                      _preventDefault_1(_event);
                      return _readHistory_2(_self, 1n);
                    }, []),
                  ),
                ],
                sl.annotateFunction(function (_unused) {
                  /* Statements */
                  return null;
                }, ["unused"]),
              );
            }, []),
          );
        }, ["event"]),
      );
      _addEventListener_3(
        _program_1(_self),
        "keyup",
        sl.annotateFunction(function (_unusedEvent) {
          /* Statements */
          return _adjustRows_1(_self);
        }, ["unusedEvent"]),
      );
      _appendChild_2(_outerElement_1(_self), _description_1(_self));
      _appendChild_2(_outerElement_1(_self), _program_1(_self));
      _appendChild_2(_outerElement_1(_self), _answer_1(_self));
      _eventListenersMutateInPlace_2(_self, _Record_0());
      _focus_1(_self);
      return _self;
    },
    ["self", "smallKansas", "description", "program", "expectedAnswer"],
  ),
], [
  ["menuItems"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zbWFsbEthbnNhcy5zdGFuZGFyZFRleHRFZGl0b3JNZW51SXRlbXMoc2VsZikKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _standardTextEditorMenuItems_2(_smallKansas_1(_self), _self);
  }, ["self"]),
], [
  ["onEvaluate"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXNwYXRjaEV2ZW50KAoJCQlDdXN0b21FdmVudCgKCQkJCSdldmFsdWF0ZScsCgkJCQkoCgkJCQkJZGV0YWlsOiBzZWxmLmN1cnJlbnRUZXh0CgkJCQkpCgkJCSkKCQkpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _dispatchEvent_2(
      _self,
      _CustomEvent_2(
        "evaluate",
        _Record_1([["detail", _currentText_1(_self)]]),
      ),
    );
  }, ["self"]),
], [
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzbWFsbEthbnNhcy5hZGRGcmFtZSgKCQkJc21hbGxLYW5zYXMuU21hbGxQcm9ncmFtKCcnLCAnJywgJycpLAoJCQlldmVudAoJCSkKCX0=",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _addFrame_3(
      _smallKansas,
      _SmallProgram_4(_smallKansas, "", "", ""),
      _event,
    );
  }, ["self", "smallKansas", "event"]),
], [
  ["programMenu"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCXNlbGYuc21hbGxLYW5zYXMubWVudSgKCQkJJ1NtYWxsIFByb2dyYW0gTWVudScsCgkJCXNlbGYubWVudUl0ZW1zLAoJCQl0cnVlLAoJCQlldmVudAoJCSkKCX0=",
  sl.annotateFunction(function (_self, _event) {
    /* Statements */
    return _menu_5(
      _smallKansas_1(_self),
      "Small Program Menu",
      _menuItems_1(_self),
      true,
      _event,
    );
  }, ["self", "event"]),
], [
  ["readHistory"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlsZXQgaGlzdG9yeSA9IHNlbGYuc21hbGxLYW5zYXMuaGlzdG9yeTsKCQlzZWxmLmhpc3RvcnlDdXJzb3IuaWZOaWwgewoJCQlzZWxmLmhpc3RvcnlDdXJzb3IgOj0gaGlzdG9yeS5zaXplCgkJfTsKCQlzZWxmLmhpc3RvcnlDdXJzb3IgOj0gc2VsZi5oaXN0b3J5Q3Vyc29yICsgYW5JbnRlZ2VyOwoJCXNlbGYuc2V0UHJvZ3JhbVRleHQoaGlzdG9yeS5hdFdyYXAoc2VsZi5oaXN0b3J5Q3Vyc29yKSkKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    let _history = _history_1(_smallKansas_1(_self));
    _ifNil_2(
      _historyCursor_1(_self),
      sl.annotateFunction(function () {
        /* Statements */
        return _historyCursorMutateInPlace_2(_self, _size_1(_history));
      }, []),
    );
    _historyCursorMutateInPlace_2(
      _self,
      _plusSign_2(_historyCursor_1(_self), _anInteger),
    );
    return _setProgramText_2(
      _self,
      _atWrap_2(_history, _historyCursor_1(_self)),
    );
  }, ["self", "anInteger"]),
], [
  ["readOnlyMutateInPlace"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCXNlbGYucHJvZ3JhbS5yZWFkT25seSA6PSBhQm9vbGVhbgoJfQ==",
  sl.annotateFunction(function (_self, _aBoolean) {
    /* Statements */
    return _readOnlyMutateInPlace_2(_program_1(_self), _aBoolean);
  }, ["self", "aBoolean"]),
], [
  ["setProgramText"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJbGV0IGVuZCA9IGFTdHJpbmcuc2l6ZTsKCQlzZWxmLnByb2dyYW0udmFsdWUgOj0gYVN0cmluZzsKCQlzZWxmLnByb2dyYW0ucm93cyA6PSBhU3RyaW5nLmxpbmVDb3VudDsKCQlzZWxmLnByb2dyYW0uZm9jdXM7CgkJc2VsZi5wcm9ncmFtLnNldFNlbGVjdGlvblJhbmdlKGVuZCwgZW5kKQoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    let _end = _size_1(_aString);
    _valueMutateInPlace_2(_program_1(_self), _aString);
    _rowsMutateInPlace_2(_program_1(_self), _lineCount_1(_aString));
    _focus_1(_program_1(_self));
    return _setSelectionRange_3(_program_1(_self), _end, _end);
  }, ["self", "aString"]),
]]);
_declareMethodList_3(["SmallKansas"], "SmallProgram", [[
  ["SmallProgram"],
  ["self", "description", "program", "expectedAnswer"],
  "eyA6c2VsZiA6ZGVzY3JpcHRpb24gOnByb2dyYW0gOmV4cGVjdGVkQW5zd2VyIHwKCQluZXdTbWFsbFByb2dyYW0oKS5pbml0aWFsaXplIShzZWxmLCBkZXNjcmlwdGlvbiwgcHJvZ3JhbSwgZXhwZWN0ZWRBbnN3ZXIpCgl9",
  sl.annotateFunction(
    function (_self, _description, _program, _expectedAnswer) {
      /* Statements */
      return _initializeInPlace_5(
        _newSmallProgram_0(),
        _self,
        _description,
        _program,
        _expectedAnswer,
      );
    },
    ["self", "description", "program", "expectedAnswer"],
  ),
]]);
_declareMethodList_3(["DocumentationTest"], "SmallProgram", [[
  ["asSmallProgram"],
  ["self", "smallKansas"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgfAoJCVNtYWxsUHJvZ3JhbShzbWFsbEthbnNhcywgJycsIHNlbGYucHJvZ3JhbS51bmxpbmVzLCBzZWxmLmV4cGVjdGVkQW5zd2VyLnVubGluZXMpCgl9",
  sl.annotateFunction(function (_self, _smallKansas) {
    /* Statements */
    return _SmallProgram_4(
      _smallKansas,
      "",
      _unlines_1(_program_1(_self)),
      _unlines_1(_expectedAnswer_1(_self)),
    );
  }, ["self", "smallKansas"]),
]]);
