package com.example.backend;

import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("api/qstn")
@AllArgsConstructor
@CrossOrigin(origins = "*")
public class ChatBoxController {
   private ChatBoxService chatBoxService;

    @PostMapping
    public ResponseEntity<String> post(@RequestBody Map<String, String> payload) {
     String question = payload.get("question");
       String answer =  chatBoxService.getAnswer(question);
        return ResponseEntity.ok(answer);
    }
}
