/*  Requires: SmallKansas  */

_declareType_6("Frame", false, "Frame", ["@Object", "@UserEventTarget"], [
  "smallKansas",
  "framePane",
  "titlePane",
  "closeButton",
  "menuButton",
  "titleText",
  "inMove",
  "x",
  "y",
  "x0",
  "y0",
  "subject",
  "eventListeners",
], null);
_declareMethodList_3(["Frame"], "Frame", [[
  ["bringToFront"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi56SW5kZXggOj0gc2VsZi5zbWFsbEthbnNhcy56SW5kaWNlcy5tYXggKyAxTAoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _zIndexMutateInPlace_2(
      _self,
      _plusSign_2(_max_1(_zIndices_1(_smallKansas_1(_self))), 1n),
    );
  }, ["self"]),
], [
  ["close"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5kaXNwYXRjaEV2ZW50KEV2ZW50KCdjbG9zZScpKTsKCQlzZWxmLnNtYWxsS2Fuc2FzLnJlbW92ZUZyYW1lKHNlbGYpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _dispatchEvent_2(_self, _Event_1("close"));
    return _removeFrame_2(_smallKansas_1(_self), _self);
  }, ["self"]),
], [
  ["colourMutateInPlace"],
  ["self", "aColour"],
  "eyA6c2VsZiA6YUNvbG91ciB8CgkJc2VsZi5mcmFtZVBhbmUuc3R5bGUuc2V0UHJvcGVydHkoJ2JhY2tncm91bmQtY29sb3InLCBhQ29sb3VyLmhleFRyaXBsZXQsICcnKQoJfQ==",
  sl.annotateFunction(function (_self, _aColour) {
    /* Statements */
    return _setProperty_4(
      _style_1(_framePane_1(_self)),
      "background-color",
      _hexTriplet_1(_aColour),
      "",
    );
  }, ["self", "aColour"]),
], [
  ["createElements"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmFtZVBhbmUgOj0gJ2RpdicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6IFsKCQkJCQknZnJhbWVQYW5lJywKCQkJCQlzZWxmLnN1YmplY3QudHlwZU5hbWUsCgkJCQkJc2VsZi5zdWJqZWN0Lm5hbWUKCQkJCV0udW53b3JkcwoJCQkpCgkJKTsKCQlzZWxmLnRpdGxlUGFuZSA6PSAnZGl2Jy5jcmVhdGVFbGVtZW50KAoJCQkoCgkJCQljbGFzczogJ3RpdGxlUGFuZScKCQkJKQoJCSk7CgkJc2VsZi5jbG9zZUJ1dHRvbiA6PSAnc3BhbicuY3JlYXRlRWxlbWVudCgKCQkJKAoJCQkJY2xhc3M6ICdjbG9zZUJ1dHRvbicKCQkJKQoJCSk7CgkJc2VsZi50aXRsZVRleHQgOj0gJ3NwYW4nLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAndGl0bGVUZXh0JwoJCQkpCgkJKTsKCQlzZWxmLm1lbnVCdXR0b24gOj0gJ3NwYW4nLmNyZWF0ZUVsZW1lbnQoCgkJCSgKCQkJCWNsYXNzOiAnbWVudUJ1dHRvbicKCQkJKQoJCSk7CgkJc2VsZi50aXRsZVBhbmUuYXBwZW5kQ2hpbGRyZW4oCgkJCVsKCQkJCXNlbGYuY2xvc2VCdXR0b24sCgkJCQlzZWxmLnRpdGxlVGV4dCwKCQkJCXNlbGYubWVudUJ1dHRvbgoJCQldCgkJKTsKCQlzZWxmLmZyYW1lUGFuZS5hcHBlbmRDaGlsZHJlbigKCQkJWwoJCQkJc2VsZi50aXRsZVBhbmUsCgkJCQlzZWxmLnN1YmplY3Qub3V0ZXJFbGVtZW50CgkJCV0KCQkpOwoJCXNlbGYuY2xvc2VCdXR0b24udGV4dENvbnRlbnQgOj0gJ8OXJzsKCQlzZWxmLm1lbnVCdXR0b24udGV4dENvbnRlbnQgOj0gJ+KYsCc7CgkJc2VsZi5pbk1vdmUgOj0gZmFsc2UKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _framePaneMutateInPlace_2(
      _self,
      _createElement_2(
        "div",
        _Record_1([[
          "class",
          _unwords_1([
            "framePane",
            _typeName_1(_subject_1(_self)),
            _name_1(_subject_1(_self)),
          ]),
        ]]),
      ),
    );
    _titlePaneMutateInPlace_2(
      _self,
      _createElement_2("div", _Record_1([["class", "titlePane"]])),
    );
    _closeButtonMutateInPlace_2(
      _self,
      _createElement_2("span", _Record_1([["class", "closeButton"]])),
    );
    _titleTextMutateInPlace_2(
      _self,
      _createElement_2("span", _Record_1([["class", "titleText"]])),
    );
    _menuButtonMutateInPlace_2(
      _self,
      _createElement_2("span", _Record_1([["class", "menuButton"]])),
    );
    _appendChildren_2(_titlePane_1(_self), [
      _closeButton_1(_self),
      _titleText_1(_self),
      _menuButton_1(_self),
    ]);
    _appendChildren_2(_framePane_1(_self), [
      _titlePane_1(_self),
      _outerElement_1(_subject_1(_self)),
    ]);
    _textContentMutateInPlace_2(_closeButton_1(_self), "×");
    _textContentMutateInPlace_2(_menuButton_1(_self), "☰");
    return _inMoveMutateInPlace_2(_self, false);
  }, ["self"]),
], [
  ["fontMutateInPlace"],
  ["self", "fontName"],
  "eyA6c2VsZiA6Zm9udE5hbWUgfAoJCXNlbGYuZnJhbWVQYW5lLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtZmFtaWx5JywgZm9udE5hbWUsICcnKQoJfQ==",
  sl.annotateFunction(function (_self, _fontName) {
    /* Statements */
    return _setProperty_4(
      _style_1(_framePane_1(_self)),
      "--font-family",
      _fontName,
      "",
    );
  }, ["self", "fontName"]),
], [
  ["fontSizeMutateInPlace"],
  ["self", "fontSize"],
  "eyA6c2VsZiA6Zm9udFNpemUgfAoJCXNlbGYuZnJhbWVQYW5lLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtc2l6ZScsIGZvbnRTaXplLCAnJykKCX0=",
  sl.annotateFunction(function (_self, _fontSize) {
    /* Statements */
    return _setProperty_4(
      _style_1(_framePane_1(_self)),
      "--font-size",
      _fontSize,
      "",
    );
  }, ["self", "fontSize"]),
], [
  ["initializeInPlace"],
  ["self", "smallKansas", "subject"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOnN1YmplY3QgfAoJCXNlbGYuc21hbGxLYW5zYXMgOj0gc21hbGxLYW5zYXM7CgkJc2VsZi5zdWJqZWN0IDo9IHN1YmplY3Q7CgkJc2VsZi5jcmVhdGVFbGVtZW50czsKCQlzZWxmLnNldEV2ZW50SGFuZGxlcnM7CgkJc2VsZi50aXRsZSA6PSBzdWJqZWN0LnRpdGxlOwoJCXNlbGYuZXZlbnRMaXN0ZW5lcnMgOj0gUmVjb3JkKCk7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _subject) {
    /* Statements */
    _smallKansasMutateInPlace_2(_self, _smallKansas);
    _subjectMutateInPlace_2(_self, _subject);
    _createElements_1(_self);
    _setEventHandlers_1(_self);
    _titleMutateInPlace_2(_self, _title_1(_subject));
    _eventListenersMutateInPlace_2(_self, _Record_0());
    return _self;
  }, ["self", "smallKansas", "subject"]),
], [
  ["menuItems"],
  ["self"],
  "eyA6c2VsZiB8CgkJWwoJCQlNZW51SXRlbSgnSGVscCcsIG5pbCkgeyA6ZXZlbnQgfAoJCQkJc2VsZi5zbWFsbEthbnNhcy5oZWxwRm9yKHNlbGYuc3ViamVjdC5uYW1lLCBldmVudCkKCQkJfSwKCQkJTWVudUl0ZW0oJ0NvbG91ciBDaG9vc2VyJywgbmlsKSB7IDpldmVudCB8CgkJCQlzZWxmLnNtYWxsS2Fuc2FzLmNvbG91ckNob29zZXJPbihzZWxmLCBldmVudCkKCQkJfSwKCQkJTWVudUl0ZW0oJ0ZvbnQgTWVudScsIG5pbCkgeyA6ZXZlbnQgfAoJCQkJc2VsZi5zbWFsbEthbnNhcy5mb250TWVudU9uKHNlbGYsIHRydWUsIGV2ZW50KQoJCQl9LAoJCQlNZW51SXRlbSgnRm9udCBTaXplIE1lbnUnLCBuaWwpIHsgOmV2ZW50IHwKCQkJCXNlbGYuc21hbGxLYW5zYXMuZm9udFNpemVNZW51T24oc2VsZiwgdHJ1ZSwgZXZlbnQpCgkJCX0KCQldCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return [
      _MenuItem_3(
        "Help",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _helpFor_3(
            _smallKansas_1(_self),
            _name_1(_subject_1(_self)),
            _event,
          );
        }, ["event"]),
      ),
      _MenuItem_3(
        "Colour Chooser",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _colourChooserOn_3(_smallKansas_1(_self), _self, _event);
        }, ["event"]),
      ),
      _MenuItem_3(
        "Font Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontMenuOn_4(_smallKansas_1(_self), _self, true, _event);
        }, ["event"]),
      ),
      _MenuItem_3(
        "Font Size Menu",
        null,
        sl.annotateFunction(function (_event) {
          /* Statements */
          return _fontSizeMenuOn_4(_smallKansas_1(_self), _self, true, _event);
        }, ["event"]),
      ),
    ];
  }, ["self"]),
], [
  ["moveTo"],
  ["self", "x", "y"],
  "eyA6c2VsZiA6eCA6eSB8CgkJc2VsZi54IDo9IHg7CgkJc2VsZi55IDo9IHk7CgkJc2VsZi5mcmFtZVBhbmUuc3R5bGUuc2V0UHJvcGVydHkoJ2xlZnQnLCB4LnByaW50U3RyaW5nICsrICdweCcsICcnKTsKCQlzZWxmLmZyYW1lUGFuZS5zdHlsZS5zZXRQcm9wZXJ0eSgndG9wJywgeS5wcmludFN0cmluZyArKyAncHgnLCAnJykKCX0=",
  sl.annotateFunction(function (_self, _x, _y) {
    /* Statements */
    _xMutateInPlace_2(_self, _x);
    _yMutateInPlace_2(_self, _y);
    _setProperty_4(
      _style_1(_framePane_1(_self)),
      "left",
      _plusSignPlusSign_2(_printString_1(_x), "px"),
      "",
    );
    return _setProperty_4(
      _style_1(_framePane_1(_self)),
      "top",
      _plusSignPlusSign_2(_printString_1(_y), "px"),
      "",
    );
  }, ["self", "x", "y"]),
], [
  ["onClose"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYuYWRkRXZlbnRMaXN0ZW5lcignY2xvc2UnLCBhRnVuY3Rpb24vMSk7CgkJc2VsZgoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    _addEventListener_3(_self, "close", _aFunction_1);
    return _self;
  }, ["self", "aFunction/1"]),
], [
  ["outerElement"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmFtZVBhbmUKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _framePane_1(_self);
  }, ["self"]),
], [
  ["setEventHandlers"],
  ["self"],
  "eyA6c2VsZiB8CgkJbGV0IHBvaW50ZXJCZWdpbiA9IHsgOmV2ZW50IHwKCQkJbGV0IHRpdGxlUmVjdCA9IGV2ZW50LnRhcmdldC5nZXRCb3VuZGluZ0NsaWVudFJlY3Q7CgkJCWV2ZW50LnN0b3BQcm9wYWdhdGlvbkFuZFByZXZlbnREZWZhdWx0OwoJCQlzZWxmLmJyaW5nVG9Gcm9udDsKCQkJZXZlbnQudGFyZ2V0LnNldFBvaW50ZXJDYXB0dXJlKGV2ZW50LnBvaW50ZXJJZCk7CgkJCXNlbGYuaW5Nb3ZlIDo9IHRydWU7CgkJCXNlbGYueDAgOj0gZXZlbnQueCAtIHRpdGxlUmVjdC54OwoJCQlzZWxmLnkwIDo9IGV2ZW50LnkgLSB0aXRsZVJlY3QueQoJCX07CgkJbGV0IHBvaW50ZXJNb3ZlID0geyA6ZXZlbnQgfAoJCQlzZWxmLmluTW92ZS5pZlRydWUgewoJCQkJc2VsZi5tb3ZlVG8oCgkJCQkJZXZlbnQueCAtIHNlbGYueDAsCgkJCQkJZXZlbnQueS0gc2VsZi55MAoJCQkJKQoJCQl9CgkJfTsKCQlsZXQgcG9pbnRlckVuZCA9IHsgOmV2ZW50IHwKCQkJZXZlbnQudGFyZ2V0LnJlbGVhc2VQb2ludGVyQ2FwdHVyZShldmVudC5wb2ludGVySWQpOwoJCQlzZWxmLmluTW92ZSA6PSBmYWxzZQoJCX07CgkJc2VsZi5jbG9zZUJ1dHRvbi5hZGRFdmVudExpc3RlbmVyKCdjbGljaycpIHsgOmV2ZW50IHwKCQkJc2VsZi5jbG9zZQoJCX07CgkJc2VsZi5tZW51QnV0dG9uLmFkZEV2ZW50TGlzdGVuZXIoJ2NsaWNrJykgeyA6ZXZlbnQgfAoJCQlzZWxmLnNtYWxsS2Fuc2FzLm1lbnUoJ0ZyYW1lIE1lbnUnLCBzZWxmLnN1YmplY3QuZnJhbWVNZW51SXRlbXMgKysgc2VsZi5tZW51SXRlbXMsIHRydWUsIGV2ZW50KQoJCX07CgkJc2VsZi50aXRsZVBhbmUuYWRkRXZlbnRMaXN0ZW5lcignY29udGV4dG1lbnUnKSB7IDpldmVudCB8CgkJCS8qIC4uLiAqLwoJCX07CgkJc2VsZi50aXRsZVBhbmUuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcmRvd24nLCBwb2ludGVyQmVnaW4vMSk7CgkJc2VsZi50aXRsZVBhbmUuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm1vdmUnLCBwb2ludGVyTW92ZS8xLCAoY2FwdHVyZTogdHJ1ZSwgcGFzc2l2ZTogdHJ1ZSkpOwoJCXNlbGYudGl0bGVQYW5lLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJjYW5jZWwnLCBwb2ludGVyRW5kLzEpOwoJCXNlbGYudGl0bGVQYW5lLmFkZEV2ZW50TGlzdGVuZXIoJ3BvaW50ZXJ1cCcsIHBvaW50ZXJFbmQvMSk7CgkJc2VsZi50aXRsZVBhbmUuYWRkRXZlbnRMaXN0ZW5lcigncG9pbnRlcm91dCcsIHBvaW50ZXJFbmQvMSk7CgkJc2VsZi5mcmFtZVBhbmUuYWRkRXZlbnRMaXN0ZW5lcigna2V5ZG93bicpIHsgOmV2ZW50IHwKCQkJZXZlbnQuY3RybEtleS5pZlRydWUgewoJCQkJKGV2ZW50LmtleSA9ICdFc2NhcGUnKS5pZlRydWUgewoJCQkJCXNlbGYuY2xvc2UKCQkJCX0KCQkJfQoJCX0KCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    let _pointerBegin_1 = sl.annotateFunction(function (_event) {
      /* Statements */
      let _titleRect = _getBoundingClientRect_1(_target_1(_event));
      _stopPropagationAndPreventDefault_1(_event);
      _bringToFront_1(_self);
      _setPointerCapture_2(_target_1(_event), _pointerId_1(_event));
      _inMoveMutateInPlace_2(_self, true);
      _x0MutateInPlace_2(_self, _hyphenMinus_2(_x_1(_event), _x_1(_titleRect)));
      return _y0MutateInPlace_2(
        _self,
        _hyphenMinus_2(_y_1(_event), _y_1(_titleRect)),
      );
    }, ["event"]);
    sl.splArityCheck(_pointerBegin_1, 1, "Initializer: _pointerBegin_1");
    let _pointerMove_1 = sl.annotateFunction(function (_event) {
      /* Statements */
      return _ifTrue_2(
        _inMove_1(_self),
        sl.annotateFunction(function () {
          /* Statements */
          return _moveTo_3(
            _self,
            _hyphenMinus_2(_x_1(_event), _x0_1(_self)),
            _hyphenMinus_2(_y_1(_event), _y0_1(_self)),
          );
        }, []),
      );
    }, ["event"]);
    sl.splArityCheck(_pointerMove_1, 1, "Initializer: _pointerMove_1");
    let _pointerEnd_1 = sl.annotateFunction(function (_event) {
      /* Statements */
      _releasePointerCapture_2(_target_1(_event), _pointerId_1(_event));
      return _inMoveMutateInPlace_2(_self, false);
    }, ["event"]);
    sl.splArityCheck(_pointerEnd_1, 1, "Initializer: _pointerEnd_1");
    _addEventListener_3(
      _closeButton_1(_self),
      "click",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _close_1(_self);
      }, ["event"]),
    );
    _addEventListener_3(
      _menuButton_1(_self),
      "click",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _menu_5(
          _smallKansas_1(_self),
          "Frame Menu",
          _plusSignPlusSign_2(
            _frameMenuItems_1(_subject_1(_self)),
            _menuItems_1(_self),
          ),
          true,
          _event,
        );
      }, ["event"]),
    );
    _addEventListener_3(
      _titlePane_1(_self),
      "contextmenu",
      sl.annotateFunction(function (_event) {
      }, ["event"]),
    );
    _addEventListener_3(_titlePane_1(_self), "pointerdown", _pointerBegin_1);
    _addEventListener_4(
      _titlePane_1(_self),
      "pointermove",
      _pointerMove_1,
      _Record_1([["capture", true], ["passive", true]]),
    );
    _addEventListener_3(_titlePane_1(_self), "pointercancel", _pointerEnd_1);
    _addEventListener_3(_titlePane_1(_self), "pointerup", _pointerEnd_1);
    _addEventListener_3(_titlePane_1(_self), "pointerout", _pointerEnd_1);
    return _addEventListener_3(
      _framePane_1(_self),
      "keydown",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _ifTrue_2(
          _ctrlKey_1(_event),
          sl.annotateFunction(function () {
            /* Statements */
            return _ifTrue_2(
              _equalsSign_2(_key_1(_event), "Escape"),
              sl.annotateFunction(function () {
                /* Statements */
                return _close_1(_self);
              }, []),
            );
          }, []),
        );
      }, ["event"]),
    );
  }, ["self"]),
], [
  ["title"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50aXRsZVRleHQudGV4dENvbnRlbnQKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _textContent_1(_titleText_1(_self));
  }, ["self"]),
], [
  ["titleMutateInPlace"],
  ["self", "aString"],
  "eyA6c2VsZiA6YVN0cmluZyB8CgkJc2VsZi50aXRsZVRleHQudGV4dENvbnRlbnQgOj0gYVN0cmluZwoJfQ==",
  sl.annotateFunction(function (_self, _aString) {
    /* Statements */
    return _textContentMutateInPlace_2(_titleText_1(_self), _aString);
  }, ["self", "aString"]),
], [
  ["zIndex"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmFtZVBhbmUuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZSgnei1pbmRleCcpLnBhcnNlRGVjaW1hbEludGVnZXIKCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _parseDecimalInteger_1(
      _getPropertyValue_2(_style_1(_framePane_1(_self)), "z-index"),
    );
  }, ["self"]),
], [
  ["zIndexMutateInPlace"],
  ["self", "anInteger"],
  "eyA6c2VsZiA6YW5JbnRlZ2VyIHwKCQlzZWxmLmZyYW1lUGFuZS5zdHlsZS5zZXRQcm9wZXJ0eSgnei1pbmRleCcsIGFuSW50ZWdlci5pbnRlZ2VyU3RyaW5nLCAnJykKCX0=",
  sl.annotateFunction(function (_self, _anInteger) {
    /* Statements */
    return _setProperty_4(
      _style_1(_framePane_1(_self)),
      "z-index",
      _integerString_1(_anInteger),
      "",
    );
  }, ["self", "anInteger"]),
]]);
_declareMethodList_3(["SmallKansas"], "Frame", [[
  ["Frame"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJbmV3RnJhbWUoKS5pbml0aWFsaXplIShzZWxmLCBzdWJqZWN0KQoJfQ==",
  sl.annotateFunction(function (_self, _subject) {
    /* Statements */
    return _initializeInPlace_3(_newFrame_0(), _self, _subject);
  }, ["self", "subject"]),
]]);
