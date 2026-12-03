import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TextPage } from '../../text-page/text-page';

@Component({
  selector: 'app-privacy-statement',
  imports: [RouterLink, TextPage],
  templateUrl: './privacy-statement.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PrivacyStatement {}
