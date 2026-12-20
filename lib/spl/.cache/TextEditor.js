/*  Requires: SmallKansas  */

_declareType_6("TextEditor", false, "TextEditor", [
  "@Object",
  "@UserEventTarget",
  "@View",
], [
  "smallKansas",
  "editorPane",
  "editorText",
  "mimeType",
  "title",
  "clientMenuItems",
  "eventListeners",
], null);
_declareMethodList_3(["TextEditor"], "TextEditor", [[
  ["addMenuItems"],
  ["self", "aCollection"],
  "eyA6c2VsZiA6YUNvbGxlY3Rpb24gfAoJCXNlbGYuY2xpZW50TWVudUl0ZW1zLmFkZEFsbCEoYUNvbGxlY3Rpb24pCgl9",
  function (_self, _aCollection) {
    return _addAllInPlace_2(_clientMenuItems_1(_self), _aCollection);
  },
], [
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGl0b3JQYW5lIDo9ICdkaXYnLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnZWRpdG9yUGFuZScKCQkJKQoJCSk7CgkJc2VsZi5lZGl0b3JUZXh0IDo9IChzZWxmLm1pbWVUeXBlID0gJ3RleHQvcGxhaW4nKS5pZiB7CgkJCSdwcmUnLmNyZWF0ZUVsZW1lbnQKCQl9IHsKCQkJJ2RpdicuY3JlYXRlRWxlbWVudAoJCX07CgkJc2VsZi5lZGl0b3JUZXh0LnNldEF0dHJpYnV0ZXMoCgkJCSgKCQkJCWNsYXNzOiAnZWRpdG9yVGV4dCcsCgkJCQljb250ZW50RWRpdGFibGU6ICd0cnVlJywKCQkJCXNwZWxsY2hlY2s6ICdmYWxzZScKCQkJKQoJCSk7CgkJc2VsZi5lZGl0b3JQYW5lLmFwcGVuZENoaWxkKHNlbGYuZWRpdG9yVGV4dCkKCX0=",
  function (_self) {
    _editorPaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "editorPane"]])),
    );
    _editorTextMutateInPlace_2(
      _self,
      _if_3(_equalsSign_2(_mimeType_1(_self), "text/plain"), function () {
        return _createElement_1("pre");
      }, function () {
        return _createElement_1("div");
      }),
    );
    _setAttributes_2(
      _editorText_1(_self),
      _Record_1([["class", "editorText"], ["contentEditable", "true"], [
        "spellcheck",
        "false",
      ]]),
    );
    return _appendChild_2(_editorPane_1(_self), _editorText_1(_self));
  },
], [
  ["currentText"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGl0b3JUZXh0LnRleHRDb250ZW50Cgl9",
  function (_self) {
    return _textContent_1(_editorText_1(_self));
  },
], [
  ["editableMutateInPlace"],
  ["self", "aBoolean"],
  "eyA6c2VsZiA6YUJvb2xlYW4gfAoJCXNlbGYuZWRpdG9yVGV4dC5zZXRBdHRyaWJ1dGUoJ2NvbnRlbnRFZGl0YWJsZScsIGFCb29sZWFuLnByaW50U3RyaW5nKQoJfQ==",
  function (_self, _aBoolean) {
    return _setAttribute_3(
      _editorText_1(_self),
      "contentEditable",
      _printString_1(_aBoolean),
    );
  },
], [
  ["initializeInPlace"],
  ["self", "smallKansas", "title", "mimeType", "contents"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOnRpdGxlIDptaW1lVHlwZSA6Y29udGVudHMgfAoJCXNlbGYuc21hbGxLYW5zYXMgOj0gc21hbGxLYW5zYXM7CgkJc2VsZi50aXRsZSA6PSB0aXRsZTsKCQlzZWxmLm1pbWVUeXBlIDo9IG1pbWVUeXBlOwoJCXNlbGYuY2xpZW50TWVudUl0ZW1zIDo9IFtdOwoJCXNlbGYuY3JlYXRlRWxlbWVudHM7CgkJc2VsZi5zZXRFdmVudEhhbmRsZXJzOwoJCXNlbGYuc2V0RWRpdG9yVGV4dChjb250ZW50cyk7CgkJc2VsZi5ldmVudExpc3RlbmVycyA6PSBSZWNvcmQoKTsKCQlzZWxmCgl9",
  function (_self, _smallKansas, _title, _mimeType, _contents) {
    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _titleMutateInPlace_2(_self, _title);
    _mimeTypeMutateInPlace_2(_self, _mimeType);
    _clientMenuItemsMutateInPlace_2(_self, []);
    _createElements_1(_self);
    _setEventHandlers_1(_self);
    _setEditorText_2(_self, _contents);
    _eventListenersMutateInPlace_2(_self, _Record_0());
    return _self;
  },
], [
  ["insertText"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc3lzdGVtLndpbmRvdy5pbnNlcnRTdHJpbmdBdENhcmV0KGFTdHJpbmcpCgl9",
  function (_self, _aString) {
    return _insertStringAtCaret_2(_window_1(_system), _aString);
  },
], [
  ["menuItems"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5zbWFsbEthbnNhcy5zdGFuZGFyZFRleHRFZGl0b3JNZW51SXRlbXMoc2VsZikgKysgc2VsZi5jbGllbnRNZW51SXRlbXMKCX0=",
  function (_self) {
    return _plusSignPlusSign_2(
      _standardTextEditorMenuItems_2(_smallKansas_1(_self), _self),
      _clientMenuItems_1(_self),
    );
  },
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGl0b3JQYW5lCgl9",
  function (_self) {
    return _editorPane_1(_self);
  },
], [
  ["setEditorText"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi5taW1lVHlwZS5jYXNlT2YoWwoJCQkndGV4dC9odG1sJyAtPiB7CgkJCQlzZWxmLmVkaXRvclRleHQuaW5uZXJIdG1sIDo9IGFTdHJpbmcKCQkJfSwKCQkJJ3RleHQvbWFya2Rvd24nIC0+IHsKCQkJCXNlbGYuZWRpdG9yVGV4dC5pbm5lckh0bWwgOj0gYVN0cmluZy5tYXJrZG93blRvSHRtbAoJCQl9LAoJCQkndGV4dC9wbGFpbicgLT4gewoJCQkJc2VsZi5lZGl0b3JUZXh0LnRleHRDb250ZW50IDo9IGFTdHJpbmcKCQkJfQoJCV0pIHsKCQkJc2VsZi53YXJuaW5nKCdzZXRFZGl0b3JUZXh0OiB1bmtvd24gbWltZVR5cGU6ICcgKysgc2VsZi5taW1lVHlwZSkKCQl9Cgl9",
  function (_self, _aString) {
    return _caseOf_3(_mimeType_1(_self), [
      _hyphenMinusGreaterThanSign_2("text/html", function () {
        return _innerHtmlMutateInPlace_2(_editorText_1(_self), _aString);
      }),
      _hyphenMinusGreaterThanSign_2("text/markdown", function () {
        return _innerHtmlMutateInPlace_2(
          _editorText_1(_self),
          _markdownToHtml_1(_aString),
        );
      }),
      _hyphenMinusGreaterThanSign_2("text/plain", function () {
        return _textContentMutateInPlace_2(_editorText_1(_self), _aString);
      }),
    ], function () {
      return _warning_2(
        _self,
        _plusSignPlusSign_2(
          "setEditorText: unkown mimeType: ",
          _mimeType_1(_self),
        ),
      );
    });
  },
], [
  ["setEventHandlers"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5lZGl0b3JUZXh0LmFkZEV2ZW50TGlzdGVuZXIoJ2NvbnRleHRtZW51JykgeyA6ZXZlbnQgfAoJCQlldmVudC5wcmV2ZW50RGVmYXVsdDsKCQkJc2VsZi50ZXh0RWRpdG9yTWVudShldmVudCkKCQl9OwoJCXNlbGYuZWRpdG9yVGV4dC5hZGRFdmVudExpc3RlbmVyKCdrZXlkb3duJykgeyA6ZXZlbnQgfAoJCQlldmVudC5jdHJsS2V5LmlmVHJ1ZSB7CgkJCQlsZXQgd2hlcmUgPSBzeXN0ZW0ud2luZG93LmNhcmV0Qm91bmRpbmdCb3g7CgkJCQlsZXQgYmluZGluZ3MgPSBzZWxmLm1lbnVJdGVtcy5jb2xsZWN0IHsgOmVhY2ggfAoJCQkJCWVhY2gua2V5QmluZGluZyhldmVudCwgd2hlcmUpCgkJCQl9OwoJCQkJc2VsZi5zbWFsbEthbnNhcy53aGVyZSA6PSB3aGVyZTsKCQkJCWV2ZW50LmtleS5jYXNlT2YoCgkJCQkJYmluZGluZ3MsCgkJCQkJeyA6a2V5IHwgbmlsIH0KCQkJCSkKCQkJfQoJCX0KCX0=",
  function (_self) {
    _addEventListener_3(_editorText_1(_self), "contextmenu", function (_event) {
      _preventDefault_1(_event);
      return _textEditorMenu_2(_self, _event);
    });
    return _addEventListener_3(
      _editorText_1(_self),
      "keydown",
      function (_event) {
        return _ifTrue_2(_ctrlKey_1(_event), function () {
          let _where = _caretBoundingBox_1(_window_1(_system));
          let _bindings = _collect_2(_menuItems_1(_self), function (_each) {
            return _keyBinding_3(_each, _event, _where);
          });
          _whereMutateInPlace_2(_smallKansas_1(_self), _where);
          return _caseOf_3(_key_1(_event), _bindings, function (_key) {
            return null;
          });
        });
      },
    );
  },
], [
  ["textEditorMenu"],
  ["self", "event"],
  "eyA6c2VsZiA6ZXZlbnQgfAoJCXNlbGYuc21hbGxLYW5zYXMubWVudSgKCQkJJ1RleHQgRWRpdG9yIE1lbnUnLAoJCQlzZWxmLm1lbnVJdGVtcywKCQkJdHJ1ZSwKCQkJZXZlbnQKCQkpCgl9",
  function (_self, _event) {
    return _menu_5(
      _smallKansas_1(_self),
      "Text Editor Menu",
      _menuItems_1(_self),
      true,
      _event,
    );
  },
]]);
_declareMethodList_3(["SmallKansas"], "TextEditor", [[
  ["TextEditor"],
  ["self", "title", "mimeType", "contents"],
  "eyA6c2VsZiA6dGl0bGUgOm1pbWVUeXBlIDpjb250ZW50cyB8CgkJbmV3VGV4dEVkaXRvcigpLmluaXRpYWxpemUhKHNlbGYsIHRpdGxlLCBtaW1lVHlwZSwgY29udGVudHMpCgl9",
  function (_self, _title, _mimeType, _contents) {
    return _initializeInPlace_5(
      _newTextEditor_0(),
      _self,
      _title,
      _mimeType,
      _contents,
    );
  },
], [
  ["standardTextEditorMenuItems"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJWwoJCQlNZW51SXRlbSgnQWNjZXB0IEl0JywgJ3MnKSB7IDpldmVudCB8CgkJCQlzdWJqZWN0LmRpc3BhdGNoRXZlbnQoCgkJCQkJQ3VzdG9tRXZlbnQoCgkJCQkJCSdhY2NlcHQnLAoJCQkJCQkoCgkJCQkJCQlkZXRhaWw6IHN1YmplY3QuY3VycmVudFRleHQKCQkJCQkJKQoJCQkJCSkKCQkJCSkKCQkJfSwKCQkJTWVudUl0ZW0oJ0Jyb3dzZSBJdCcsICdiJykgeyA6ZXZlbnQgfAoJCQkJc2VsZi5icm93c2VyT24oCgkJCQkJc3lzdGVtLndpbmRvdy5zZWxlY3RlZFRleHRPcldvcmRBdENhcmV0LAoJCQkJCWV2ZW50CgkJCQkpCgkJCX0sCgkJCU1lbnVJdGVtKCdEbyBJdCcsICdkJykgeyA6ZXZlbnQgfAoJCQkJbGV0IHRleHQgPSBzeXN0ZW0ud2luZG93LnNlbGVjdGVkVGV4dE9yUGFyYWdyYXBoQXRDYXJldDsKCQkJCXNlbGYuZXZhbHVhdGUodGV4dCwgZXZlbnQpCgkJCX0sCgkJCU1lbnVJdGVtKCdIZWxwIEZvciBJdCcsICdoJykgeyA6ZXZlbnQgfAoJCQkJc2VsZi5oZWxwRm9yKAoJCQkJCXN5c3RlbS53aW5kb3cuc2VsZWN0ZWRUZXh0T3JXb3JkQXRDYXJldC5yZXNvbHZlTWV0aG9kTmFtZSwKCQkJCQlldmVudAoJCQkJKQoJCQl9LAoJCQlNZW51SXRlbSgnSW1wbGVtZW50b3JzIE9mIEl0JywgJ20nKSB7IDpldmVudCB8CgkJCQlzZWxmLmltcGxlbWVudG9yc09mKAoJCQkJCXN5c3RlbS53aW5kb3cuc2VsZWN0ZWRUZXh0T3JXb3JkQXRDYXJldC5yZXNvbHZlTWV0aG9kTmFtZSwKCQkJCQlldmVudAoJCQkJKQoJCQl9LAoJCQlNZW51SXRlbSgnSW5zcGVjdCBJdCcsICdpJykgeyA6ZXZlbnQgfAoJCQkJc2VsZi5pbnNwZWN0b3JPbigKCQkJCQlzZWxmLmV2YWx1YXRlKAoJCQkJCQlzeXN0ZW0ud2luZG93LnNlbGVjdGVkVGV4dE9yV29yZEF0Q2FyZXQsCgkJCQkJCWV2ZW50CgkJCQkJKSwKCQkJCQlldmVudAoJCQkJKQoJCQl9LAoJCQlNZW51SXRlbSgnUGxheSBJdCcsICdFbnRlcicpIHsgOmV2ZW50IHwKCQkJCWxldCB0ZXh0ID0gc3lzdGVtLndpbmRvdy5zZWxlY3RlZFRleHRPclBhcmFncmFwaEF0Q2FyZXQ7CgkJCQlsZXQgZGVjb3JhdGVkVGV4dCA9IFsneycsIHRleHQsICd9Lm51bGxhcnlBcHBseS5wbGF5J10udW53b3JkczsKCQkJCXNlbGYuZXZhbHVhdGUoZGVjb3JhdGVkVGV4dCwgZXZlbnQpCgkJCX0sCgkJCU1lbnVJdGVtKCdQcmludCBJdCcsICdwJykgeyA6ZXZlbnQgfAoJCQkJbGV0IHRleHQgPSBzeXN0ZW0ud2luZG93LnNlbGVjdGVkVGV4dE9yUGFyYWdyYXBoQXRDYXJldDsKCQkJCWxldCBhbnN3ZXIgPSBzZWxmLmV2YWx1YXRlKHRleHQsIGV2ZW50KS5wcmludFN0cmluZzsKCQkJCXN1YmplY3QuaW5zZXJ0VGV4dCgnICcgKysgYW5zd2VyKQoJCQl9LAoJCQlNZW51SXRlbSgnUmVmZXJlbmNlcyBUbyBJdCcsIG5pbCkgeyA6ZXZlbnQgfAoJCQkJc2VsZi5yZWZlcmVuY2VzVG8oCgkJCQkJc3lzdGVtLndpbmRvdy5zZWxlY3RlZFRleHRPcldvcmRBdENhcmV0LnJlc29sdmVNZXRob2ROYW1lLAoJCQkJCWV2ZW50CgkJCQkpCgkJCX0sCgkJCU1lbnVJdGVtKCdSZXF1aXJlIEl0JywgbmlsKSB7IDpldmVudCB8CgkJCQlzeXN0ZW0ucGFja2FnZSgKCQkJCQlzeXN0ZW0ud2luZG93LnNlbGVjdGVkVGV4dE9yV29yZEF0Q2FyZXQKCQkJCSkucmVxdWlyZS50aGVuIHsgOnVudXNlZCB8CgkJCQkJc3ViamVjdC5pbnNlcnRUZXh0KCcqUGFja2FnZSBsb2FkZWQqJykKCQkJCX0KCQkJfSwKCQkJTWVudUl0ZW0oJ1Jlc2V0IFN5bnRoZXNpc2VyJywgJy4nKSB7IDpldmVudCB8CgkJCQlzeXN0ZW0uY2xvY2sucmVtb3ZlQWxsITsKCQkJCXN5c3RlbS5zY1N5bnRoLnJlc2V0CgkJCX0KCQldCgl9",
  function (_self, _subject) {
    return [
      _MenuItem_3("Accept It", "s", function (_event) {
        return _dispatchEvent_2(
          _subject,
          _CustomEvent_2(
            "accept",
            _Record_1([["detail", _currentText_1(_subject)]]),
          ),
        );
      }),
      _MenuItem_3("Browse It", "b", function (_event) {
        return _browserOn_3(
          _self,
          _selectedTextOrWordAtCaret_1(_window_1(_system)),
          _event,
        );
      }),
      _MenuItem_3("Do It", "d", function (_event) {
        let _text = _selectedTextOrParagraphAtCaret_1(_window_1(_system));
        return _evaluate_3(_self, _text, _event);
      }),
      _MenuItem_3("Help For It", "h", function (_event) {
        return _helpFor_3(
          _self,
          _resolveMethodName_1(
            _selectedTextOrWordAtCaret_1(_window_1(_system)),
          ),
          _event,
        );
      }),
      _MenuItem_3("Implementors Of It", "m", function (_event) {
        return _implementorsOf_3(
          _self,
          _resolveMethodName_1(
            _selectedTextOrWordAtCaret_1(_window_1(_system)),
          ),
          _event,
        );
      }),
      _MenuItem_3("Inspect It", "i", function (_event) {
        return _inspectorOn_3(
          _self,
          _evaluate_3(
            _self,
            _selectedTextOrWordAtCaret_1(_window_1(_system)),
            _event,
          ),
          _event,
        );
      }),
      _MenuItem_3("Play It", "Enter", function (_event) {
        let _text = _selectedTextOrParagraphAtCaret_1(_window_1(_system));
        let _decoratedText = _unwords_1(["{", _text, "}.nullaryApply.play"]);
        return _evaluate_3(_self, _decoratedText, _event);
      }),
      _MenuItem_3("Print It", "p", function (_event) {
        let _text = _selectedTextOrParagraphAtCaret_1(_window_1(_system));
        let _answer = _printString_1(_evaluate_3(_self, _text, _event));
        return _insertText_2(_subject, _plusSignPlusSign_2(" ", _answer));
      }),
      _MenuItem_3("References To It", null, function (_event) {
        return _referencesTo_3(
          _self,
          _resolveMethodName_1(
            _selectedTextOrWordAtCaret_1(_window_1(_system)),
          ),
          _event,
        );
      }),
      _MenuItem_3("Require It", null, function (_event) {
        return _then_2(
          _require_1(
            _package_2(
              _system,
              _selectedTextOrWordAtCaret_1(_window_1(_system)),
            ),
          ),
          function (_unused) {
            return _insertText_2(_subject, "*Package loaded*");
          },
        );
      }),
      _MenuItem_3("Reset Synthesiser", ".", function (_event) {
        _removeAllInPlace_1(_clock_1(_system));
        return _reset_1(_scSynth_1(_system));
      }),
    ];
  },
]]);
