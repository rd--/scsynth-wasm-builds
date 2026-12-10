/*  Requires: DocumentObjectModel Duration Set  */

_declareTrait_2("@SmallKansan", "SmallKansas");
_declareMethodList_3(["@SmallKansan"], "SmallKansas", [[
  ["openIn"],
  ["self", "smallKansas", "event"],
  "eyA6c2VsZiA6c21hbGxLYW5zYXMgOmV2ZW50IHwKCQlzZWxmLnR5cGVSZXNwb25zaWJpbGl0eSgnQFNtYWxsS2Fuc2FuPj5vcGVuSW4nKQoJfQ==",
  sl.annotateFunction(function (_self, _smallKansas, _event) {
    /* Statements */
    return _typeResponsibility_2(_self, "@SmallKansan>>openIn");
  }, ["self", "smallKansas", "event"]),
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
  sl.annotateFunction(function (_self, _subject, _event) {
    /* Statements */
    let _frame = _Frame_2(_self, _subject);
    _frameMutateInPlace_2(_subject, _frame);
    _zIndexMutateInPlace_2(_frame, _plusSign_2(_max_1(_zIndices_1(_self)), 1n));
    _ifNotNil_2(
      _event,
      sl.annotateFunction(function () {
        /* Statements */
        return _moveTo_3(_frame, _x_1(_event), _y_1(_event));
      }, []),
    );
    _uncheckedIncludeInPlace_2(_frameSet_1(_self), _frame);
    _appendChild_2(_container_1(_self), _outerElement_1(_frame));
    return _frame;
  }, ["self", "subject", "event"]),
], [
  ["addFrameWithAnimator"],
  ["self", "subject", "event", "delay", "aFunction/0"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgOmRlbGF5IDphRnVuY3Rpb24vMCB8CgkJbGV0IHRpbWVySWQgPSBhRnVuY3Rpb24vMC5zY2hlZHVsZUV2ZXJ5KGRlbGF5KTsKCQlsZXQgZnJhbWUgPSBzZWxmLmFkZEZyYW1lKHN1YmplY3QsIGV2ZW50KTsKCQlmcmFtZS5hZGRFdmVudExpc3RlbmVyKCdjbG9zZScpIHsgOnVudXNlZEV2ZW50IHwKCQkJdGltZXJJZC5jYW5jZWwKCQl9OwoJCWZyYW1lCgl9",
  sl.annotateFunction(function (_self, _subject, _event, _delay, _aFunction_0) {
    sl.splArityCheck(
      _aFunction_0,
      0,
      "Function definition: _self, _subject, _event, _delay, _aFunction_0",
    ); /* Statements */
    let _timerId = _scheduleEvery_2(_aFunction_0, _delay);
    let _frame = _addFrame_3(_self, _subject, _event);
    _addEventListener_3(
      _frame,
      "close",
      sl.annotateFunction(function (_unusedEvent) {
        /* Statements */
        return _cancel_1(_timerId);
      }, ["unusedEvent"]),
    );
    return _frame;
  }, ["self", "subject", "event", "delay", "aFunction/0"]),
], [
  ["browserOn"],
  ["self", "name", "event"],
  "eyA6c2VsZiA6bmFtZSA6ZXZlbnQgfAoJCXN5c3RlbS5pc1R5cGVOYW1lKG5hbWUpLmlmIHsKCQkJc2VsZi5hZGRGcmFtZShzZWxmLlR5cGVCcm93c2VyLnNldFBhdGgoW25hbWVdKSwgZXZlbnQpCgkJfSB7CgkJCXN5c3RlbS5pc1RyYWl0TmFtZShuYW1lKS5pZiB7CgkJCQlzZWxmLmFkZEZyYW1lKHNlbGYuVHJhaXRCcm93c2VyLnNldFBhdGgoW25hbWVdKSwgZXZlbnQpCgkJCX0gewoJCQkJc2VsZi53YXJuaW5nKCdicm93c2VyT246IG5vdCB0eXBlIG9yIHRyYWl0OiAnICsrIG5hbWUpCgkJCX0KCQl9Cgl9",
  sl.annotateFunction(function (_self, _name, _event) {
    /* Statements */
    return _if_3(
      _isTypeName_2(_system, _name),
      sl.annotateFunction(function () {
        /* Statements */
        return _addFrame_3(
          _self,
          _setPath_2(_TypeBrowser_1(_self), [_name]),
          _event,
        );
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _if_3(
          _isTraitName_2(_system, _name),
          sl.annotateFunction(function () {
            /* Statements */
            return _addFrame_3(
              _self,
              _setPath_2(_TraitBrowser_1(_self), [_name]),
              _event,
            );
          }, []),
          sl.annotateFunction(function () {
            /* Statements */
            return _warning_2(
              _self,
              _plusSignPlusSign_2("browserOn: not type or trait: ", _name),
            );
          }, []),
        );
      }, []),
    );
  }, ["self", "name", "event"]),
], [
  ["colourMutateInPlace"],
  ["self", "aColour"],
  "eyA6c2VsZiA6YUNvbG91ciB8CgkJc2VsZi5jb250YWluZXIuc3R5bGUuc2V0UHJvcGVydHkoJ2JhY2tncm91bmQtY29sb3InLCBhQ29sb3VyLmhleFRyaXBsZXQsICcnKQoJfQ==",
  sl.annotateFunction(function (_self, _aColour) {
    /* Statements */
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "background-color",
      _hexTriplet_1(_aColour),
      "",
    );
  }, ["self", "aColour"]),
], [
  ["dialog"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCWxldCBkaWFsb2cgPSAnZGlhbG9nJy5jcmVhdGVFbGVtZW50OwoJCWRpYWxvZy5hcHBlbmRDaGlsZChzdWJqZWN0Lm91dGVyRWxlbWVudCk7CgkJZGlhbG9nLnN0eWxlLnNldFByb3BlcnR5KCdsZWZ0JywgZXZlbnQueC5wcmludFN0cmluZyArKyAncHgnLCAnJyk7CgkJZGlhbG9nLnN0eWxlLnNldFByb3BlcnR5KCd0b3AnLCBldmVudC55LnByaW50U3RyaW5nICsrICdweCcsICcnKTsKCQlzZWxmLmNvbnRhaW5lci5hcHBlbmRDaGlsZChkaWFsb2cpOwoJCXN1YmplY3QuZGlhbG9nKGRpYWxvZyk7CgkJZGlhbG9nLnNob3dNb2RhbDsKCQlkaWFsb2cKCX0=",
  sl.annotateFunction(function (_self, _subject, _event) {
    /* Statements */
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
  }, ["self", "subject", "event"]),
], [
  ["evaluate"],
  ["self", "aString", "event"],
  "eyA6c2VsZiA6YVN0cmluZyA6ZXZlbnQgfAoJCXNlbGYuaGlzdG9yeS5hZGQhKGFTdHJpbmcpOwoJCXN5c3RlbS5ldmFsdWF0ZU5vdGlmeWluZyhhU3RyaW5nKSB7IDplcnIgfAoJCQlzZWxmLmluc3BlY3Rvck9uKGVyciwgZXZlbnQpOwoJCQllcnIKCQl9Cgl9",
  sl.annotateFunction(function (_self, _aString, _event) {
    /* Statements */
    _addInPlace_2(_history_1(_self), _aString);
    return _evaluateNotifying_3(
      _system,
      _aString,
      sl.annotateFunction(function (_err) {
        /* Statements */
        _inspectorOn_3(_self, _err, _event);
        return _err;
      }, ["err"]),
    );
  }, ["self", "aString", "event"]),
], [
  ["font"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250YWluZXIuc3R5bGUuZ2V0UHJvcGVydHlWYWx1ZSgnLS1mb250LWZhbWlseScpCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _getPropertyValue_2(_style_1(_container_1(_self)), "--font-family");
  }, ["self"]),
], [
  ["fontMenuEntriesOn"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJWwoJCQknQVBMIDMzMycgLT4gJ0FQTDMzMycsCgkJCSdBUEwgMzg1JyAtPiAnQVBMMzg1IFVuaWNvZGUnLAoJCQknQ29tcHV0ZXIgTW9kZXJuJyAtPiAnQ29tcHV0ZXIgTW9kZXJuJywKCQkJJ0V1bGVyJyAtPiAnTmVvIEV1bGVyJywKCQkJJ0xvcyBBbHRvcycgLT4gJ0xvcyBBbHRvcycsCgkJCSdNb25hY28nIC0+ICdNb25hY28nLAoJCQknUGFyYyBQbGFjZScgLT4gJ1BhcmMgUGxhY2UnLAoJCQknVmlydHVlJyAtPiAnVmlydHVlJwoJCV0uY29sbGVjdCB7IDpmb250TmFtZSB8CgkJCU1lbnVJdGVtKGZvbnROYW1lLmtleSwgbmlsKSB7IDp1bnVzZWRFdmVudCB8CgkJCQlzdWJqZWN0LmZvbnQgOj0gZm9udE5hbWUudmFsdWUKCQkJfQoJCX0KCX0=",
  sl.annotateFunction(function (_self, _subject) {
    /* Statements */
    return _collect_2(
      [
        _hyphenMinusGreaterThanSign_2("APL 333", "APL333"),
        _hyphenMinusGreaterThanSign_2("APL 385", "APL385 Unicode"),
        _hyphenMinusGreaterThanSign_2("Computer Modern", "Computer Modern"),
        _hyphenMinusGreaterThanSign_2("Euler", "Neo Euler"),
        _hyphenMinusGreaterThanSign_2("Los Altos", "Los Altos"),
        _hyphenMinusGreaterThanSign_2("Monaco", "Monaco"),
        _hyphenMinusGreaterThanSign_2("Parc Place", "Parc Place"),
        _hyphenMinusGreaterThanSign_2("Virtue", "Virtue"),
      ],
      sl.annotateFunction(function (_fontName) {
        /* Statements */
        return _MenuItem_3(
          _key_1(_fontName),
          null,
          sl.annotateFunction(function (_unusedEvent) {
            /* Statements */
            return _fontMutateInPlace_2(_subject, _value_1(_fontName));
          }, ["unusedEvent"]),
        );
      }, ["fontName"]),
    );
  }, ["self", "subject"]),
], [
  ["fontMenuOn"],
  ["self", "subject", "isTransient", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6aXNUcmFuc2llbnQgOmV2ZW50IHwKCQlzZWxmLm1lbnUoJ0ZvbnQgTWVudScsIHNlbGYuZm9udE1lbnVFbnRyaWVzT24oc3ViamVjdCksIGlzVHJhbnNpZW50LCBldmVudCkKCX0=",
  sl.annotateFunction(function (_self, _subject, _isTransient, _event) {
    /* Statements */
    return _menu_5(
      _self,
      "Font Menu",
      _fontMenuEntriesOn_2(_self, _subject),
      _isTransient,
      _event,
    );
  }, ["self", "subject", "isTransient", "event"]),
], [
  ["fontMutateInPlace"],
  ["self", "fontName"],
  "eyA6c2VsZiA6Zm9udE5hbWUgfAoJCXNlbGYuY29udGFpbmVyLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtZmFtaWx5JywgZm9udE5hbWUsICcnKQoJfQ==",
  sl.annotateFunction(function (_self, _fontName) {
    /* Statements */
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "--font-family",
      _fontName,
      "",
    );
  }, ["self", "fontName"]),
], [
  ["fontSizeMenuEntriesOn"],
  ["self", "subject"],
  "eyA6c2VsZiA6c3ViamVjdCB8CgkJWyc4cHQnLCAnMTBwdCcsICcxMnB0JywgJzE2cHQnLCAnMjBwdCcsICcyNHB0JywgJzMycHQnXS5jb2xsZWN0IHsgOmZvbnRTaXplIHwKCQkJTWVudUl0ZW0oZm9udFNpemUsIG5pbCkgeyA6dW51c2VkRXZlbnQgfAoJCQkJc3ViamVjdC5mb250U2l6ZSA6PSBmb250U2l6ZQoJCQl9CgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _subject) {
    /* Statements */
    return _collect_2(
      ["8pt", "10pt", "12pt", "16pt", "20pt", "24pt", "32pt"],
      sl.annotateFunction(function (_fontSize) {
        /* Statements */
        return _MenuItem_3(
          _fontSize,
          null,
          sl.annotateFunction(function (_unusedEvent) {
            /* Statements */
            return _fontSizeMutateInPlace_2(_subject, _fontSize);
          }, ["unusedEvent"]),
        );
      }, ["fontSize"]),
    );
  }, ["self", "subject"]),
], [
  ["fontSizeMenuOn"],
  ["self", "subject", "isTransient", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6aXNUcmFuc2llbnQgOmV2ZW50IHwKCQlzZWxmLm1lbnUoCgkJCSdGb250IFNpemUgTWVudScsCgkJCXNlbGYuZm9udFNpemVNZW51RW50cmllc09uKHN1YmplY3QpLAoJCQlpc1RyYW5zaWVudCwKCQkJZXZlbnQKCQkpCgl9",
  sl.annotateFunction(function (_self, _subject, _isTransient, _event) {
    /* Statements */
    return _menu_5(
      _self,
      "Font Size Menu",
      _fontSizeMenuEntriesOn_2(_self, _subject),
      _isTransient,
      _event,
    );
  }, ["self", "subject", "isTransient", "event"]),
], [
  ["fontSizeMutateInPlace"],
  ["self", "fontSize"],
  "eyA6c2VsZiA6Zm9udFNpemUgfAoJCXNlbGYuY29udGFpbmVyLnN0eWxlLnNldFByb3BlcnR5KCctLWZvbnQtc2l6ZScsIGZvbnRTaXplLCAnJykKCX0=",
  sl.annotateFunction(function (_self, _fontSize) {
    /* Statements */
    return _setProperty_4(
      _style_1(_container_1(_self)),
      "--font-size",
      _fontSize,
      "",
    );
  }, ["self", "fontSize"]),
], [
  ["implementorsOf"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCWxldCBicmFja2V0ZWRTdWJqZWN0ID0gJz4+JyArKyBzdWJqZWN0ICsrICcvJzsKCQlsZXQgbWV0aG9kU2lnbmF0dXJlcyA9IHN5c3RlbS5hbGxNZXRob2RzLmNvbGxlY3Qoc2lnbmF0dXJlLzEpLnNlbGVjdCB7IDplYWNoIHwKCQkJZWFjaC5pbmNsdWRlc1N1YnN0cmluZyhicmFja2V0ZWRTdWJqZWN0KQoJCX0uY29weVdpdGhvdXRJZGVudGljYWxFbGVtZW50cy5zb3J0OwoJCXNlbGYuYWRkRnJhbWUoc2VsZi5NZXRob2RTaWduYXR1cmVCcm93c2VyKG1ldGhvZFNpZ25hdHVyZXMsIGZhbHNlKSwgZXZlbnQpCgl9",
  sl.annotateFunction(function (_self, _subject, _event) {
    /* Statements */
    let _bracketedSubject = _plusSignPlusSign_2(
      _plusSignPlusSign_2(">>", _subject),
      "/",
    );
    let _methodSignatures = _sort_1(
      _copyWithoutIdenticalElements_1(
        _select_2(
          _collect_2(_allMethods_1(_system), _signature_1),
          sl.annotateFunction(function (_each) {
            /* Statements */
            return _includesSubstring_2(_each, _bracketedSubject);
          }, ["each"]),
        ),
      ),
    );
    return _addFrame_3(
      _self,
      _MethodSignatureBrowser_3(_self, _methodSignatures, false),
      _event,
    );
  }, ["self", "subject", "event"]),
], [
  ["initializeInPlace"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jb250YWluZXIgOj0gJ3NtYWxsS2Fuc2FzJy5nZXRFbGVtZW50QnlJZDsKCQlzZWxmLmZyYW1lU2V0IDo9IElkZW50aXR5U2V0KCk7CgkJc2VsZi5jYWNoZSA6PSBSZWNvcmQoKTsKCQlzZWxmLmhpc3RvcnkgOj0gW107CgkJc2VsZi5jb250YWluZXIuYWRkRXZlbnRMaXN0ZW5lcignY29udGV4dG1lbnUnKSB7IDpldmVudCB8CgkJCShldmVudC50YXJnZXQgPT0gc2VsZi5jb250YWluZXIpLmlmVHJ1ZSB7CgkJCQlldmVudC5wcmV2ZW50RGVmYXVsdDsKCQkJCXNlbGYuV29ybGRNZW51KHRydWUsIGV2ZW50KQoJCQl9CgkJfTsKCQlzZWxmCgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    _containerMutateInPlace_2(_self, _getElementById_1("smallKansas"));
    _frameSetMutateInPlace_2(_self, _IdentitySet_0());
    _cacheMutateInPlace_2(_self, _Record_0());
    _historyMutateInPlace_2(_self, []);
    _addEventListener_3(
      _container_1(_self),
      "contextmenu",
      sl.annotateFunction(function (_event) {
        /* Statements */
        return _ifTrue_2(
          _equalsSignEqualsSign_2(_target_1(_event), _container_1(_self)),
          sl.annotateFunction(function () {
            /* Statements */
            _preventDefault_1(_event);
            return _WorldMenu_3(_self, true, _event);
          }, []),
        );
      }, ["event"]),
    );
    return _self;
  }, ["self"]),
], [
  ["midiAccess"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi53aGVuQ2FjaGVkKCdtaWRpQWNjZXNzJykgewoJCQlzeXN0ZW0ud2luZG93Lm5hdmlnYXRvci5yZXF1ZXN0TWlkaUFjY2VzcwoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _whenCached_3(
      _self,
      "midiAccess",
      sl.annotateFunction(function () {
        /* Statements */
        return _requestMidiAccess_1(_navigator_1(_window_1(_system)));
      }, []),
    );
  }, ["self"]),
], [
  ["referencesTo"],
  ["self", "subject", "event"],
  "eyA6c2VsZiA6c3ViamVjdCA6ZXZlbnQgfAoJCXNlbGYuYWRkRnJhbWUoCgkJCXNlbGYuTWV0aG9kU2lnbmF0dXJlQnJvd3NlcigKCQkJCXN5c3RlbS5tZXRob2RTb3VyY2VDb2RlU2VhcmNoKHN1YmplY3QpLmNvbGxlY3Qoc2lnbmF0dXJlLzEpLAoJCQkJZmFsc2UKCQkJKSwKCQkJZXZlbnQKCQkpCgl9",
  sl.annotateFunction(function (_self, _subject, _event) {
    /* Statements */
    return _addFrame_3(
      _self,
      _MethodSignatureBrowser_3(
        _self,
        _collect_2(_methodSourceCodeSearch_2(_system, _subject), _signature_1),
        false,
      ),
      _event,
    );
  }, ["self", "subject", "event"]),
], [
  ["removeFrame"],
  ["self", "frame"],
  "eyA6c2VsZiA6ZnJhbWUgfAoJCWZyYW1lLm91dGVyRWxlbWVudC5yZW1vdmU7CgkJc2VsZi5mcmFtZVNldC5yZW1vdmUhKGZyYW1lKQoJfQ==",
  sl.annotateFunction(function (_self, _frame) {
    /* Statements */
    _remove_1(_outerElement_1(_frame));
    return _removeInPlace_2(_frameSet_1(_self), _frame);
  }, ["self", "frame"]),
], [
  ["withMidiAccess"],
  ["self", "aFunction/1"],
  "eyA6c2VsZiA6YUZ1bmN0aW9uLzEgfAoJCXNlbGYubWlkaUFjY2Vzcy50aGVuRWxzZSB7IDptaWRpQWNjZXNzIHwKCQkJYUZ1bmN0aW9uKG1pZGlBY2Nlc3MpCgkJfSB7IDptZXNzYWdlIHwKCQkJc2VsZi53YXJuaW5nKCd3aXRoTWlkaUFjY2Vzczogbm8gbWlkaUFjY2VzczogJyArIG1lc3NhZ2UpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self, _aFunction_1) {
    sl.splArityCheck(
      _aFunction_1,
      1,
      "Function definition: _self, _aFunction_1",
    ); /* Statements */
    return _thenElse_3(
      _midiAccess_1(_self),
      sl.annotateFunction(function (_midiAccess) {
        /* Statements */
        return _aFunction_1(_midiAccess);
      }, ["midiAccess"]),
      sl.annotateFunction(function (_message) {
        /* Statements */
        return _warning_2(
          _self,
          _plusSign_2("withMidiAccess: no midiAccess: ", _message),
        );
      }, ["message"]),
    );
  }, ["self", "aFunction/1"]),
], [
  ["zIndices"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5mcmFtZVNldC5pc0VtcHR5LmlmIHsKCQkJWzBdCgkJfSB7CgkJCXNlbGYuZnJhbWVTZXQuY29sbGVjdCh6SW5kZXgvMSkKCQl9Cgl9",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _if_3(
      _isEmpty_1(_frameSet_1(_self)),
      sl.annotateFunction(function () {
        /* Statements */
        return [0n];
      }, []),
      sl.annotateFunction(function () {
        /* Statements */
        return _collect_2(_frameSet_1(_self), _zIndex_1);
      }, []),
    );
  }, ["self"]),
]]);
_declareMethodList_3(["Void"], "SmallKansas", [[
  ["SmallKansas"],
  [],
  "ewoJCW5ld1NtYWxsS2Fuc2FzKCkuaW5pdGlhbGl6ZSEKCX0=",
  sl.annotateFunction(function () {
    /* Statements */
    return _initializeInPlace_1(_newSmallKansas_0());
  }, []),
]]);
_declareMethodList_3(["System"], "SmallKansas", [[
  ["smallKansans"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi50cmFpdFR5cGVzKCdAU21hbGxLYW5zYW4nKS5jb2xsZWN0IHsgOmVhY2ggfAoJCQlzeXN0ZW0udHlwZUxvb2t1cChlYWNoKQoJCX0KCX0=",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _collect_2(
      _traitTypes_2(_self, "@SmallKansan"),
      sl.annotateFunction(function (_each) {
        /* Statements */
        return _typeLookup_2(_system, _each);
      }, ["each"]),
    );
  }, ["self"]),
], [
  ["smallKansas"],
  ["self"],
  "eyA6c2VsZiB8CgkJc2VsZi5jYWNoZWQoJ3NtYWxsS2Fuc2FzJykgewoJCQlTbWFsbEthbnNhcygpCgkJfQoJfQ==",
  sl.annotateFunction(function (_self) {
    /* Statements */
    return _cached_3(
      _self,
      "smallKansas",
      sl.annotateFunction(function () {
        /* Statements */
        return _SmallKansas_0();
      }, []),
    );
  }, ["self"]),
]]);
