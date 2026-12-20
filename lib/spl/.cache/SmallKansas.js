/*  Requires: DocumentObjectModel Duration Set  */

_declareTrait_2("@SmallKansan", "SmallKansas");
_declareMethodList_3(["@SmallKansan"], "SmallKansas", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQFNtYWxsS2Fuc2FuPj5vcGVuSW4nKQoJfQ==",
  function (_self, _smallKansas, _event) {
    return _typeResponsibility_2(_self, "@SmallKansan>>openIn");
  },
]]);
_declareType_6("SmallKansas", false, "SmallKansas", ["@Object", "@Cache"], [
  "container",
  "frameSet",
  "cache",
  "history",
  "where",
], null);
_declareMethodList_3(["SmallKansas"], "SmallKansas", [[
  ["addFrame"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCWxldCBmcmFtZSA9IEZyYW1lKHNlbGYsIHN1YmplY3QpOwoJCXN1YmplY3QuZnJhbWUgOj0gZnJhbWU7CgkJZnJhbWUuekluZGV4IDo9IHNlbGYuekluZGljZXMubWF4ICsgMTsKCQlldmVudC5pZk5vdE5pbCB7CgkJCWZyYW1lLm1vdmVUbyhldmVudC54LCBldmVudC55KQoJCX07CgkJc2VsZi5mcmFtZVNldC51bmNoZWNrZWRJbmNsdWRlIShmcmFtZSk7CgkJc2VsZi5jb250YWluZXIuYXBwZW5kQ2hpbGQoZnJhbWUub3V0ZXJFbGVtZW50KTsKCQlmcmFtZQoJfQ==",
  function (_self, _subject, _event) {
    let _frame = _Frame_2(_self, _subject);
    _frameMutateInPlace_2(_subject, _frame);
    _zIndexMutateInPlace_2(_frame, _plusSign_2(_max_1(_zIndices_1(_self)), 1n));
    _ifNotNil_2(_event, function () {
      return _moveTo_3(_frame, _x_1(_event), _y_1(_event));
    });
    _uncheckedIncludeInPlace_2(_frameSet_1(_self), _frame);
    _appendChild_2(_container_1(_self), _outerElement_1(_frame));
    return _frame;
  },
], [
  ["addFrameWithAnimator"],
  ["self", "subject", "event", "delay", "aFunction/0"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgOmRlbGF5IDphRnVuY3Rpb24vMCB8CgkJbGV0IHRpbWVySWQgPSBhRnVuY3Rpb24vMC5zY2hlZHVsZUV2ZXJ5KGRlbGF5KTsKCQlsZXQgZnJhbWUgPSBzZWxmLmFkZEZyYW1lKHN1YmplY3QsIGV2ZW50KTsKCQlmcmFtZS5hZGRFdmVudExpc3RlbmVyKCdjbG9zZScpIHsgOnVudXNlZEV2ZW50IHwKCQkJdGltZXJJZC5jYW5jZWwKCQl9OwoJCWZyYW1lCgl9",
  function (_self, _subject, _event, _delay, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _subject, _event, _delay, _aFunction_0",
    );

    let _timerId = _scheduleEvery_2(_aFunction_0, _delay);
    let _frame = _addFrame_3(_self, _subject, _event);
    _addEventListener_3(_frame, "close", function (_unusedEvent) {
      return _cancel_1(_timerId);
    });
    return _frame;
  },
], [
  ["browserOn"],
  ["self", "name", "event"],
  "eyA6c2VsZiA6bmFtZSA6ZXZlbnQgfAoJCXN5c3RlbS5pc1R5cGVOYW1lKG5hbWUpLmlmIHsKCQkJc2VsZi5hZGRGcmFtZShzZWxmLlR5cGVCcm93c2VyLnNldFBhdGgoW25hbWVdKSwgZXZlbnQpCgkJfSB7CgkJCXN5c3RlbS5pc1RyYWl0TmFtZShuYW1lKS5pZiB7CgkJCQlzZWxmLmFkZEZyYW1lKHNlbGYuVHJhaXRCcm93c2VyLnNldFBhdGgoW25hbWVdKSwgZXZlbnQpCgkJCX0gewoJCQkJc2VsZi53YXJuaW5nKCdicm93c2VyT246IG5vdCB0eXBlIG9yIHRyYWl0OiAnICsrIG5hbWUpCgkJCX0KCQl9Cgl9",
  function (_self, _name, _event) {
    return _if_3(_isTypeName_2(_system, _name), function () {
      return _addFrame_3(
        _self,
        _setPath_2(_TypeBrowser_1(_self), [_name]),
        _event,
      );
    }, function () {
      return _if_3(_isTraitName_2(_system, _name), function () {
        return _addFrame_3(
          _self,
          _setPath_2(_TraitBrowser_1(_self), [_name]),
          _event,
        );
      }, function () {
        return _warning_2(
          _self,
          _plusSignPlusSign_2("browserOn: not type or trait: ", _name),
        );
      });
    });
  },
], [
  ["colourMutateInPlace"],
  ["self", "aColour"],
  "eyA6c2VsZiA6YUNvbG91ciB8CgkJc2VsZi5jb250YWluZXIuc3R5bGUuc2V0UHJvcGVydHkoJ2JhY2tncm91bmQtY29sb3InLCBhQ29sb3VyLmhleFRyaXBsZXQsICcnKQoJfQ==",
  function (_self, _aColour) {
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "background-color",
      _hexTriplet_1(_aColour),
      "",
    );
  },
], [
  ["dialog"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCWxldCBkaWFsb2cgPSAnZGlhbG9nJy5jcmVhdGVFbGVtZW50OwoJCWRpYWxvZy5hcHBlbmRDaGlsZChzdWJqZWN0Lm91dGVyRWxlbWVudCk7CgkJZGlhbG9nLnN0eWxlLnNldFByb3BlcnR5KCdsZWZ0JywgZXZlbnQueC5wcmludFN0cmluZyArKyAncHgnLCAnJyk7CgkJZGlhbG9nLnN0eWxlLnNldFByb3BlcnR5KCd0b3AnLCBldmVudC55LnByaW50U3RyaW5nICsrICdweCcsICcnKTsKCQlzZWxmLmNvbnRhaW5lci5hcHBlbmRDaGlsZChkaWFsb2cpOwoJCXN1YmplY3QuZGlhbG9nKGRpYWxvZyk7CgkJZGlhbG9nLnNob3dNb2RhbDsKCQlkaWFsb2cKCX0=",
  function (_self, _subject, _event) {
    let _dialog = _createElement_1("dialog");
    _appendChild_2(_dialog, _outerElement_1(_subject));
    _setProperty_4(
      _style_1(_dialog),
      "left",
      _plusSignPlusSign_2(_printString_1(_x_1(_event)), "px"),
      "",
    );
    _setProperty_4(
      _style_1(_dialog),
      "top",
      _plusSignPlusSign_2(_printString_1(_y_1(_event)), "px"),
      "",
    );
    _appendChild_2(_container_1(_self), _dialog);
    _dialog_2(_subject, _dialog);
    _showModal_1(_dialog);
    return _dialog;
  },
], [
  ["evaluate"],
  ["self", "aString", "event"],
  "eyA6c2VsZiA6YVN0cmluZyA6ZXZlbnQgfAoJCXNlbGYuaGlzdG9yeS5hZGQhKGFTdHJpbmcpOwoJCXN5c3RlbS5ldmFsdWF0ZU5vdGlmeWluZyhhU3RyaW5nKSB7IDplcnIgfAoJCQlzZWxmLmluc3BlY3Rvck9uKGVyciwgZXZlbnQpOwoJCQllcnIKCQl9Cgl9",
  function (_self, _aString, _event) {
    _addInPlace_2(_history_1(_self), _aString);
    return _evaluateNotifying_3(_system, _aString, function (_err) {
      _inspectorOn_3(_self, _err, _event);
      return _err;
    });
  },
], [
  ["font"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250YWluZXIuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZSgnLS1mb250LWZhbWlseScpCgl9",
  function (_self) {
    return _getPropertyValue_2(_style_1(_container_1(_self)), "--font-family");
  },
], [
  ["fontMenuEntriesOn"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJWwoJCQknQVBMIDMzMycgLT4gJ0FQTDMzMycsCgkJCSdBUEwgMzg1JyAtPiAnQVBMMzg1IFVuaWNvZGUnLAoJCQknQ29tcHV0ZXIgTW9kZXJuJyAtPiAnQ29tcHV0ZXIgTW9kZXJuJywKCQkJJ0V1bGVyJyAtPiAnTmVvIEV1bGVyJywKCQkJJ0xvcyBBbHRvcycgLT4gJ0xvcyBBbHRvcycsCgkJCSdNb25hY28nIC0+ICdNb25hY28nLAoJCQknUGFyYyBQbGFjZScgLT4gJ1BhcmMgUGxhY2UnLAoJCQknVmlydHVlJyAtPiAnVmlydHVlJwoJCV0uY29sbGVjdCB7IDpmb250TmFtZSB8CgkJCU1lbnVJdGVtKGZvbnROYW1lLmtleSwgbmlsKSB7IDp1bnVzZWRFdmVudCB8CgkJCQlzdWJqZWN0LmZvbnQgOj0gZm9udE5hbWUudmFsdWUKCQkJfQoJCX0KCX0=",
  function (_self, _subject) {
    return _collect_2([
      _hyphenMinusGreaterThanSign_2("APL 333", "APL333"),
      _hyphenMinusGreaterThanSign_2("APL 385", "APL385 Unicode"),
      _hyphenMinusGreaterThanSign_2("Computer Modern", "Computer Modern"),
      _hyphenMinusGreaterThanSign_2("Euler", "Neo Euler"),
      _hyphenMinusGreaterThanSign_2("Los Altos", "Los Altos"),
      _hyphenMinusGreaterThanSign_2("Monaco", "Monaco"),
      _hyphenMinusGreaterThanSign_2("Parc Place", "Parc Place"),
      _hyphenMinusGreaterThanSign_2("Virtue", "Virtue"),
    ], function (_fontName) {
      return _MenuItem_3(_key_1(_fontName), null, function (_unusedEvent) {
        return _fontMutateInPlace_2(_subject, _value_1(_fontName));
      });
    });
  },
], [
  ["fontMenuOn"],
  ["self", "subject", "isTransient", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6aXNUcmFuc2llbnQgOmV2ZW50IHwKCQlzZWxmLm1lbnUoJ0ZvbnQgTWVudScsIHNlbGYuZm9udE1lbnVFbnRyaWVzT24oc3ViamVjdCksIGlzVHJhbnNpZW50LCBldmVudCkKCX0=",
  function (_self, _subject, _isTransient, _event) {
    return _menu_5(
      _self,
      "Font Menu",
      _fontMenuEntriesOn_2(_self, _subject),
      _isTransient,
      _event,
    );
  },
], [
  ["fontMutateInPlace"],
  ["self", "fontName"],
  "eyA6c2VsZiA6Zm9udE5hbWUgfAoJCXNlbGYuY29udGFpbmVyLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtZmFtaWx5JywgZm9udE5hbWUsICcnKQoJfQ==",
  function (_self, _fontName) {
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "--font-family",
      _fontName,
      "",
    );
  },
], [
  ["fontSizeMenuEntriesOn"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJWyc4cHQnLCAnMTBwdCcsICcxMnB0JywgJzE2cHQnLCAnMjBwdCcsICcyNHB0JywgJzMycHQnXS5jb2xsZWN0IHsgOmZvbnRTaXplIHwKCQkJTWVudUl0ZW0oZm9udFNpemUsIG5pbCkgeyA6dW51c2VkRXZlbnQgfAoJCQkJc3ViamVjdC5mb250U2l6ZSA6PSBmb250U2l6ZQoJCQl9CgkJfQoJfQ==",
  function (_self, _subject) {
    return _collect_2(
      ["8pt", "10pt", "12pt", "16pt", "20pt", "24pt", "32pt"],
      function (_fontSize) {
        return _MenuItem_3(_fontSize, null, function (_unusedEvent) {
          return _fontSizeMutateInPlace_2(_subject, _fontSize);
        });
      },
    );
  },
], [
  ["fontSizeMenuOn"],
  ["self", "subject", "isTransient", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6aXNUcmFuc2llbnQgOmV2ZW50IHwKCQlzZWxmLm1lbnUoCgkJCSdGb250IFNpemUgTWVudScsCgkJCXNlbGYuZm9udFNpemVNZW51RW50cmllc09uKHN1YmplY3QpLAoJCQlpc1RyYW5zaWVudCwKCQkJZXZlbnQKCQkpCgl9",
  function (_self, _subject, _isTransient, _event) {
    return _menu_5(
      _self,
      "Font Size Menu",
      _fontSizeMenuEntriesOn_2(_self, _subject),
      _isTransient,
      _event,
    );
  },
], [
  ["fontSizeMutateInPlace"],
  ["self", "fontSize"],
  "eyA6c2VsZiA6Zm9udFNpemUgfAoJCXNlbGYuY29udGFpbmVyLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtc2l6ZScsIGZvbnRTaXplLCAnJykKCX0=",
  function (_self, _fontSize) {
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "--font-size",
      _fontSize,
      "",
    );
  },
], [
  ["implementorsOf"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCWxldCBicmFja2V0ZWRTdWJqZWN0ID0gJz4+JyArKyBzdWJqZWN0ICsrICcvJzsKCQlsZXQgbWV0aG9kU2lnbmF0dXJlcyA9IHN5c3RlbS5hbGxNZXRob2RzLmNvbGxlY3Qoc2lnbmF0dXJlLzEpLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5pbmNsdWRlc1N1YnN0cmluZyhicmFja2V0ZWRTdWJqZWN0KQoJCX0uY29weVdpdGhvdXRJZGVudGljYWxFbGVtZW50cy5zb3J0OwoJCXNlbGYuYWRkRnJhbWUoc2VsZi5NZXRob2RTaWduYXR1cmVCcm93c2VyKG1ldGhvZFNpZ25hdHVyZXMsIGZhbHNlKSwgZXZlbnQpCgl9",
  function (_self, _subject, _event) {
    let _bracketedSubject = _plusSignPlusSign_2(
      _plusSignPlusSign_2(">>", _subject),
      "/",
    );
    let _methodSignatures = _sort_1(
      _copyWithoutIdenticalElements_1(
        _select_2(
          _collect_2(_allMethods_1(_system), _signature_1),
          function (_each) {
            return _includesSubstring_2(_each, _bracketedSubject);
          },
        ),
      ),
    );
    return _addFrame_3(
      _self,
      _MethodSignatureBrowser_3(_self, _methodSignatures, false),
      _event,
    );
  },
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250YWluZXIgOj0gJ3NtYWxsS2Fuc2FzJy5nZXRFbGVtZW50QnlJZDsKCQlzZWxmLmZyYW1lU2V0IDo9IElkZW50aXR5U2V0KCk7CgkJc2VsZi5jYWNoZSA6PSBSZWNvcmQoKTsKCQlzZWxmLmhpc3RvcnkgOj0gW107CgkJc2VsZi5jb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcignY29udGV4dG1lbnUnKSB7IDpldmVudCB8CgkJCShldmVudC50YXJnZXQgPT0gc2VsZi5jb250YWluZXIpLmlmVHJ1ZSB7CgkJCQlldmVudC5wcmV2ZW50RGVmYXVsdDsKCQkJCXNlbGYuV29ybGRNZW51KHRydWUsIGV2ZW50KQoJCQl9CgkJfTsKCQlzZWxmCgl9",
  function (_self) {
    _containerMutateInPlace_2(_self, _getElementById_1("smallKansas"));
    _frameSetMutateInPlace_2(_self, _IdentitySet_0());
    _cacheMutateInPlace_2(_self, _Record_0());
    _historyMutateInPlace_2(_self, []);
    _addEventListener_3(_container_1(_self), "contextmenu", function (_event) {
      return _ifTrue_2(
        _equalsSignEqualsSign_2(_target_1(_event), _container_1(_self)),
        function () {
          _preventDefault_1(_event);
          return _WorldMenu_3(_self, true, _event);
        },
      );
    });
    return _self;
  },
], [
  ["midiAccess"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aGVuQ2FjaGVkKCdtaWRpQWNjZXNzJykgewoJCQlzeXN0ZW0ud2luZG93Lm5hdmlnYXRvci5yZXF1ZXN0TWlkaUFjY2VzcwoJCX0KCX0=",
  function (_self) {
    return _whenCached_3(_self, "midiAccess", function () {
      return _requestMidiAccess_1(_navigator_1(_window_1(_system)));
    });
  },
], [
  ["referencesTo"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCXNlbGYuYWRkRnJhbWUoCgkJCXNlbGYuTWV0aG9kU2lnbmF0dXJlQnJvd3NlcigKCQkJCXN5c3RlbS5tZXRob2RTb3VyY2VDb2RlU2VhcmNoKHN1YmplY3QpLmNvbGxlY3Qoc2lnbmF0dXJlLzEpLAoJCQkJZmFsc2UKCQkJKSwKCQkJZXZlbnQKCQkpCgl9",
  function (_self, _subject, _event) {
    return _addFrame_3(
      _self,
      _MethodSignatureBrowser_3(
        _self,
        _collect_2(_methodSourceCodeSearch_2(_system, _subject), _signature_1),
        false,
      ),
      _event,
    );
  },
], [
  ["removeFrame"],
  ["self", "frame"],
  "eyA6c2VsZiA6ZnJhbWUgfAoJCWZyYW1lLm91dGVyRWxlbWVudC5yZW1vdmU7CgkJc2VsZi5mcmFtZVNldC5yZW1vdmUhKGZyYW1lKQoJfQ==",
  function (_self, _frame) {
    _remove_1(_outerElement_1(_frame));
    return _removeInPlace_2(_frameSet_1(_self), _frame);
  },
], [
  ["withMidiAccess"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubWlkaUFjY2Vzcy50aGVuRWxzZSB7IDptaWRpQWNjZXNzIHwKCQkJYUZ1bmN0aW9uKG1pZGlBY2Nlc3MpCgkJfSB7IDptZXNzYWdlIHwKCQkJc2VsZi53YXJuaW5nKCd3aXRoTWlkaUFjY2Vzczogbm8gbWlkaUFjY2VzczogJyArIG1lc3NhZ2UpCgkJfQoJfQ==",
  function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    );

    return _thenElse_3(_midiAccess_1(_self), function (_midiAccess) {
      return _aFunction_1(_midiAccess);
    }, function (_message) {
      return _warning_2(
        _self,
        _plusSign_2("withMidiAccess: no midiAccess: ", _message),
      );
    });
  },
], [
  ["zIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmFtZVNldC5pc0VtcHR5LmlmIHsKCQkJWzBdCgkJfSB7CgkJCXNlbGYuZnJhbWVTZXQuY29sbGVjdCh6SW5kZXgvMSkKCQl9Cgl9",
  function (_self) {
    return _if_3(_isEmpty_1(_frameSet_1(_self)), function () {
      return [0n];
    }, function () {
      return _collect_2(_frameSet_1(_self), _zIndex_1);
    });
  },
]]);
_declareMethodList_3(["Void"], "SmallKansas", [[
  ["SmallKansas"],
  [],
  "ewoJCW5ld1NtYWxsS2Fuc2FzKCkuaW5pdGlhbGl6ZSEKCX0=",
  function () {
    return _initializeInPlace_1(_newSmallKansas_0());
  },
]]);
_declareMethodList_3(["System"], "SmallKansas", [[
  ["smallKansans"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFpdFR5cGVzKCdAU21hbGxLYW5zYW4nKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzeXN0ZW0udHlwZUxvb2t1cChlYWNoKQoJCX0KCX0=",
  function (_self) {
    return _collect_2(_traitTypes_2(_self, "@SmallKansan"), function (_each) {
      return _typeLookup_2(_system, _each);
    });
  },
], [
  ["smallKansas"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NtYWxsS2Fuc2FzJykgewoJCQlTbWFsbEthbnNhcygpCgkJfQoJfQ==",
  function (_self) {
    return _cached_3(_self, "smallKansas", function () {
      return _SmallKansas_0();
    });
  },
]]);
